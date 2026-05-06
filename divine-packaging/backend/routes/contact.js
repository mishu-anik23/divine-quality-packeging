const router = require('express').Router();
const db     = require('../db');
const mailer = require('../models/mailer');
const { body, validationResult } = require('express-validator');

// POST /api/contact
router.post('/',
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, company, email, phone, subject, message, inquiry = 'general' } = req.body;

      const { rows } = await db.query(
        `INSERT INTO contact_messages
           (name, company, email, phone, subject, message, inquiry_type)
         VALUES ($1,$2,$3,$4,$5,$6,$7)
         RETURNING id, created_at`,
        [name, company || null, email, phone || null, subject || null, message, inquiry]
      );

      // Send notification to sales team
      mailer.sendContactAlertToSales({ name, company, email, phone, subject, message, inquiry })
            .catch((e) => console.error('[email contact alert]', e.message));

      res.status(201).json({ success: true, id: rows[0].id, message: 'Your message has been received.' });
    } catch (err) {
      console.error('[POST /contact]', err);
      res.status(500).json({ error: 'Failed to save message.' });
    }
  }
);

module.exports = router;
