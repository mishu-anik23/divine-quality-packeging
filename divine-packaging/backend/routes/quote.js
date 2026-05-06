const router  = require('express').Router();
const { v4: uuidv4 } = require('uuid');
const db      = require('../db');
const mailer  = require('../models/mailer');
const { optionalAuth } = require('../middleware/auth');

/* ── Pricing constants ────────────────────────────────────────────────────── */
const PRINT_EXTRAS  = { none: 0, flexo: 0.30, thermal: 0.50 };
const EXTRAS_PRICE  = { lam: 0.15, die: 0.20, hdl: 0.10, perf: 0.08, moist: 0.18, ins: 0.25 };
const DISCOUNT_TIERS = [
  { minQty: 10000, pct: 0.18 },
  { minQty:  5000, pct: 0.15 },
  { minQty:  2000, pct: 0.10 },
  { minQty:  1000, pct: 0.08 },
  { minQty:   500, pct: 0.03 },
];
const LEAD_TIERS = [
  { minQty: 20000, days: '18–22' },
  { minQty: 10000, days: '14–18' },
  { minQty:  5000, days: '10–14' },
  { minQty:  1000, days: '7–10'  },
  { minQty:     1, days: '5–7'   },
];

function calcPrice(basePrice, qty, printing, extras = []) {
  const printExtra  = PRINT_EXTRAS[printing] || 0;
  const extrasTotal = extras.reduce((s, e) => s + (EXTRAS_PRICE[e] || 0), 0);
  const rawUnit     = basePrice + printExtra + extrasTotal;

  const tier    = DISCOUNT_TIERS.find((t) => qty >= t.minQty);
  const discount = tier ? tier.pct : 0;
  const unitPrice = rawUnit * (1 - discount);
  const total     = unitPrice * qty;

  const lead = (LEAD_TIERS.find((t) => qty >= t.minQty) || LEAD_TIERS.at(-1)).days;

  return {
    unitPrice:    parseFloat(unitPrice.toFixed(4)),
    minTotal:     parseFloat((total * 0.92).toFixed(2)),
    maxTotal:     parseFloat((total * 1.08).toFixed(2)),
    leadTime:     lead,
    discountPct:  Math.round(discount * 100),
    printExtra,
    extrasTotal:  parseFloat(extrasTotal.toFixed(2)),
  };
}

/* ── POST /api/quote  (instant estimate) ───────────────────────────────────── */
router.post('/', async (req, res) => {
  try {
    const { productId, quantity, printing = 'none', extras = [], dimensions } = req.body;

    if (!productId || !quantity || !dimensions) {
      return res.status(400).json({ error: 'productId, quantity and dimensions are required.' });
    }

    const { rows } = await db.query(
      'SELECT id, name, base_price_per_unit, moq FROM products WHERE id = $1 AND is_active = true',
      [productId]
    );
    if (!rows.length) return res.status(404).json({ error: 'Product not found.' });

    const product  = rows[0];
    const qty      = parseInt(quantity);

    if (qty < product.moq) {
      return res.status(422).json({
        error: `Quantity ${qty} is below MOQ of ${product.moq} for this product.`,
        moq: product.moq,
      });
    }

    const estimate = calcPrice(parseFloat(product.base_price_per_unit), qty, printing, extras);

    res.json({ estimate, product: { id: product.id, name: product.name } });
  } catch (err) {
    console.error('[POST /quote]', err);
    res.status(500).json({ error: 'Failed to calculate estimate.' });
  }
});

/* ── POST /api/quote-request  (final submission) ───────────────────────────── */
router.post('/request', optionalAuth, async (req, res) => {
  try {
    const {
      product, dimensions, quantity, printing = 'none', extras = [],
      artworkUrl, estimate, contact, currency = 'USD', specialNotes,
    } = req.body;

    // Validate required fields
    if (!contact?.name || !contact?.email || !contact?.country) {
      return res.status(400).json({ error: 'contact.name, contact.email and contact.country are required.' });
    }
    if (!product?.id || !quantity || !dimensions) {
      return res.status(400).json({ error: 'product, quantity and dimensions are required.' });
    }

    // Generate unique reference
    const quoteRef = 'DQP-' + Date.now().toString(36).toUpperCase().slice(-6);

    // Look up product for snapshot
    const { rows: pRows } = await db.query(
      'SELECT * FROM products WHERE id = $1', [product.id]
    );
    const productSnapshot = pRows[0] || product;

    // Re-calculate estimate server-side (never trust client estimate for storage)
    const serverEstimate = pRows.length
      ? calcPrice(parseFloat(pRows[0].base_price_per_unit), parseInt(quantity), printing, extras)
      : estimate;

    const { rows } = await db.query(
      `INSERT INTO quote_requests
         (quote_ref, user_id, product_id, product_snapshot, dimensions, quantity,
          printing, extras, artwork_url, contact_name, contact_company, contact_email,
          contact_phone, contact_country, estimate_unit, estimate_min, estimate_max,
          estimate_lead, currency, special_notes, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,'pending')
       RETURNING id, quote_ref, created_at`,
      [
        quoteRef,
        req.user?.id || null,
        product.id,
        JSON.stringify(productSnapshot),
        JSON.stringify(dimensions),
        parseInt(quantity),
        printing,
        extras,
        artworkUrl || null,
        contact.name,
        contact.company || null,
        contact.email,
        contact.phone || null,
        contact.country,
        serverEstimate.unitPrice,
        serverEstimate.minTotal,
        serverEstimate.maxTotal,
        serverEstimate.leadTime,
        currency,
        specialNotes || null,
      ]
    );

    const saved = rows[0];

    // Fire-and-forget emails
    mailer.sendQuoteConfirmationToCustomer(contact, saved, serverEstimate, productSnapshot)
          .catch((e) => console.error('[email customer]', e.message));
    mailer.sendQuoteAlertToSales(contact, saved, serverEstimate, productSnapshot, dimensions, quantity, printing, extras)
          .catch((e) => console.error('[email sales]', e.message));

    res.status(201).json({
      success:   true,
      quoteRef:  saved.quote_ref,
      id:        saved.id,
      estimate:  serverEstimate,
      createdAt: saved.created_at,
    });
  } catch (err) {
    console.error('[POST /quote/request]', err);
    res.status(500).json({ error: 'Failed to submit quote request.' });
  }
});

/* ── GET /api/quote/status/:ref ─────────────────────────────────────────────── */
router.get('/status/:ref', async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT quote_ref, status, estimate_min, estimate_max, estimate_lead,
              contact_name, contact_country, created_at, responded_at
       FROM   quote_requests WHERE quote_ref = $1`,
      [req.params.ref.toUpperCase()]
    );
    if (!rows.length) return res.status(404).json({ error: 'Quote not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error('[GET /quote/status]', err);
    res.status(500).json({ error: 'Failed to fetch quote status.' });
  }
});

module.exports = router;
