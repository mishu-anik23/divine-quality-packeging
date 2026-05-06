const router = require('express').Router();
const axios  = require('axios');

/* Fallback static rates (used when Fixer.io key not configured) */
const FALLBACK = {
  USD: 1,
  BDT: 110.00,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.50,
  AED: 3.67,
  SGD: 1.34,
  AUD: 1.53,
  CAD: 1.36,
  INR: 83.40,
  CNY: 7.24,
  KRW: 1350.00,
};

let rateCache = null;
let cacheTime  = 0;
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

async function fetchLiveRates() {
  const key = process.env.FIXER_API_KEY;
  if (!key) throw new Error('No FIXER_API_KEY set');

  const { data } = await axios.get(
    `https://api.apilayer.com/fixer/latest?base=USD`,
    { headers: { apikey: key }, timeout: 8000 }
  );
  if (!data.success) throw new Error('Fixer API error');
  return data.rates;
}

// GET /api/exchange-rates
router.get('/', async (_req, res) => {
  try {
    const now = Date.now();
    if (rateCache && now - cacheTime < CACHE_TTL) {
      return res.json({ rates: rateCache, source: 'cache', updatedAt: new Date(cacheTime) });
    }

    try {
      const live = await fetchLiveRates();
      rateCache = live;
      cacheTime  = now;
      return res.json({ rates: live, source: 'live', updatedAt: new Date(now) });
    } catch (e) {
      // Fall back to static table
      return res.json({ rates: FALLBACK, source: 'fallback', updatedAt: new Date(now) });
    }
  } catch (err) {
    console.error('[GET /exchange-rates]', err);
    res.json({ rates: FALLBACK, source: 'fallback' });
  }
});

module.exports = router;
