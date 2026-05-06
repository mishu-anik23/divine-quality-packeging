/**
 * Divine Quality Packaging — Express API Server
 * Entry point: server.js
 */
require('dotenv').config();

const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const morgan     = require('morgan');
const compress   = require('compression');
const rateLimit  = require('express-rate-limit');
const path       = require('path');

const app = express();

/* ── Security & Middleware ──────────────────────────────────────────────── */
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compress());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.use(cors({
  origin:      process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

/* ── Rate limiting ──────────────────────────────────────────────────────── */
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max:      parseInt(process.env.RATE_LIMIT_MAX)       || 200,
  standardHeaders: true,
  legacyHeaders:   false,
  message: { error: 'Too many requests — please try again later.' },
});
app.use('/api', limiter);

/* ── Static uploads ─────────────────────────────────────────────────────── */
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/* ── Routes ──────────────────────────────────────────────────────────────── */
app.use('/api/products',       require('./routes/products'));
app.use('/api/quote',          require('./routes/quote'));
app.use('/api/shipping-rates', require('./routes/shipping'));
app.use('/api/exchange-rates', require('./routes/exchangeRates'));
app.use('/api/contact',        require('./routes/contact'));
app.use('/api/upload',         require('./routes/upload'));
app.use('/api/auth',           require('./routes/auth'));

/* ── Health check ────────────────────────────────────────────────────────── */
app.get('/health', (_req, res) => {
  res.json({
    status:  'ok',
    service: 'Divine Quality Packaging API',
    version: '1.0.0',
    time:    new Date().toISOString(),
  });
});

/* ── 404 handler ─────────────────────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});

/* ── Global error handler ────────────────────────────────────────────────── */
app.use((err, _req, res, _next) => {
  console.error('[Unhandled Error]', err);
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'An internal server error occurred.'
      : err.message,
  });
});

/* ── Start ───────────────────────────────────────────────────────────────── */
const PORT = parseInt(process.env.PORT) || 4000;
app.listen(PORT, () => {
  console.log(`\n🚀  Divine Quality Packaging API`);
  console.log(`    Port   : ${PORT}`);
  console.log(`    Env    : ${process.env.NODE_ENV || 'development'}`);
  console.log(`    Health : http://localhost:${PORT}/health\n`);
});

module.exports = app;
