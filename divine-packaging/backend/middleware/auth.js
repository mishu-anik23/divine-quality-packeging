const jwt = require('jsonwebtoken');

/**
 * Protect routes — verify JWT in Authorization header.
 */
function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  const token = header.slice(7);
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

/**
 * Optional auth — attaches user if token present, continues either way.
 */
function optionalAuth(req, res, next) {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    try {
      req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    } catch { /* ignore */ }
  }
  next();
}

/**
 * Require admin or sales role.
 */
function requireAdmin(req, res, next) {
  if (!req.user || !['admin', 'sales'].includes(req.user.role)) {
    return res.status(403).json({ error: 'Insufficient permissions.' });
  }
  next();
}

module.exports = { requireAuth, optionalAuth, requireAdmin };
