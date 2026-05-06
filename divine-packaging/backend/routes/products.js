const router = require('express').Router();
const db     = require('../db');

// GET /api/products
// Query params: category, eco, thermal, search, sort, page, limit
router.get('/', async (req, res) => {
  try {
    const {
      category, eco, thermal, search,
      sort = 'id', page = 1, limit = 50,
    } = req.query;

    const conditions = ['is_active = true'];
    const params     = [];
    let   idx        = 1;

    if (category && category !== 'all') {
      conditions.push(`category = $${idx++}`);
      params.push(category);
    }
    if (eco === 'true') {
      conditions.push(`eco_certified = true`);
    }
    if (thermal === 'true') {
      conditions.push(`thermal_printing = true`);
    }
    if (search) {
      conditions.push(`(name ILIKE $${idx} OR material ILIKE $${idx} OR $${idx} = ANY(tags))`);
      params.push(`%${search}%`);
      idx++;
    }

    const ORDER_MAP = {
      'price-asc':  'base_price_per_unit ASC',
      'price-desc': 'base_price_per_unit DESC',
      'moq-asc':    'moq ASC',
      'name':       'name ASC',
      'id':         'id ASC',
    };
    const orderBy = ORDER_MAP[sort] || 'id ASC';

    const offset = (parseInt(page) - 1) * parseInt(limit);

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const { rows } = await db.query(
      `SELECT id, name, slug, category, material_type, material,
              base_price_per_unit, moq, eco_certified, thermal_printing,
              tags, description, specs
       FROM   products
       ${where}
       ORDER BY ${orderBy}
       LIMIT $${idx} OFFSET $${idx + 1}`,
      [...params, parseInt(limit), offset]
    );

    const { rows: count } = await db.query(
      `SELECT COUNT(*) FROM products ${where}`,
      params
    );

    res.json({
      products: rows,
      total:    parseInt(count[0].count),
      page:     parseInt(page),
      limit:    parseInt(limit),
    });
  } catch (err) {
    console.error('[GET /products]', err);
    res.status(500).json({ error: 'Failed to fetch products.' });
  }
});

// GET /api/products/:slug
router.get('/:slug', async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT * FROM products WHERE slug = $1 AND is_active = true`,
      [req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ error: 'Product not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error('[GET /products/:slug]', err);
    res.status(500).json({ error: 'Failed to fetch product.' });
  }
});

module.exports = router;
