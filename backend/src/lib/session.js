import jwt from 'jsonwebtoken';

function getSecret() {
  const secret = process.env.AUTH_JWT_SECRET;
  if (!secret) throw new Error('AUTH_JWT_SECRET is required.');
  return secret;
}

export function verifySessionToken(token) {
  return jwt.verify(token, getSecret());
}

export function getBearerToken(req) {
  const header = req.header('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1] : null;
}

export function resolveSessionUser(req) {
  const token = getBearerToken(req);
  if (!token) return null;
  const payload = verifySessionToken(token);
  return { id: payload.sub, email: payload.email || null, role: payload.role || 'user' };
}
