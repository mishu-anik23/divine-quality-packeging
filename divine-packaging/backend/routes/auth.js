const router   = require('express').Router();
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const db       = require('../db');
const { requireAuth } = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

// POST /api/auth/register
router.post('/register',
  body('email').isEmail(),
  body('password').isLength({ min: 8 }),
  body('fullName').trim().notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password, fullName, company, phone, country } = req.body;
    try {
      const hash = await bcrypt.hash(password, 12);
      const { rows } = await db.query(
        `INSERT INTO users (email, password_hash, full_name, company, phone, country)
         VALUES ($1,$2,$3,$4,$5,$6)
         RETURNING id, email, full_name, role, created_at`,
        [email.toLowerCase(), hash, fullName, company || null, phone || null, country || null]
      );
      const user  = rows[0];
      const token = jwt.sign({ id: user.id, email: user.email, role: user.role },
                              process.env.JWT_SECRET,
                              { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
      res.status(201).json({ token, user });
    } catch (err) {
      if (err.code === '23505') return res.status(409).json({ error: 'Email already registered.' });
      console.error('[POST /auth/register]', err);
      res.status(500).json({ error: 'Registration failed.' });
    }
  }
);

// POST /api/auth/login
router.post('/login',
  body('email').isEmail(),
  body('password').notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    try {
      const { rows } = await db.query(
        'SELECT * FROM users WHERE email = $1',
        [email.toLowerCase()]
      );
      if (!rows.length) return res.status(401).json({ error: 'Invalid credentials.' });

      const user = rows[0];
      const ok   = await bcrypt.compare(password, user.password_hash);
      if (!ok) return res.status(401).json({ error: 'Invalid credentials.' });

      const token = jwt.sign({ id: user.id, email: user.email, role: user.role },
                              process.env.JWT_SECRET,
                              { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

      res.json({
        token,
        user: { id: user.id, email: user.email, fullName: user.full_name, role: user.role },
      });
    } catch (err) {
      console.error('[POST /auth/login]', err);
      res.status(500).json({ error: 'Login failed.' });
    }
  }
);

// GET /api/auth/me  (protected)
router.get('/me', requireAuth, async (req, res) => {
  try {
    const { rows } = await db.query(
      'SELECT id, email, full_name, company, phone, country, role, created_at FROM users WHERE id = $1',
      [req.user.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'User not found.' });
    res.json(rows[0]);
  } catch (err) {
    console.error('[GET /auth/me]', err);
    res.status(500).json({ error: 'Failed to fetch profile.' });
  }
});

// GET /api/auth/my-quotes  (protected)
router.get('/my-quotes', requireAuth, async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT quote_ref, product_snapshot->>'name' AS product_name,
              quantity, status, estimate_min, estimate_max,
              currency, created_at, responded_at
       FROM   quote_requests
       WHERE  user_id = $1
       ORDER  BY created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error('[GET /auth/my-quotes]', err);
    res.status(500).json({ error: 'Failed to fetch quotes.' });
  }
});

module.exports = router;
