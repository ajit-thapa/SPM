import { resolveSessionUser } from '../lib/session.js';

export function attachSessionUser(req, _res, next) {
  try {
    const user = resolveSessionUser(req);
    if (user) req.user = user;
  } catch (error) {
    req.authError = error;
  }
  next();
}

export function requireSessionUser(req, res, next) {
  try {
    const user = resolveSessionUser(req);
    if (!user) return res.status(401).json({ error: 'Authentication required.' });
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired session.' });
  }
}
