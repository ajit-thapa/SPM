const buckets = new Map();
export function rateLimit(options = {}) {
  const windowMs = options.windowMs ?? 10000;
  const max = options.max ?? 100;
  return (req, res, next) => {
    const key = `${req.ip}:${req.user?.id || 'anon'}`;
    const now = Date.now();
    const entry = buckets.get(key) || { count: 0, resetAt: now + windowMs };
    if (now > entry.resetAt) { entry.count = 0; entry.resetAt = now + windowMs; }
    entry.count += 1;
    buckets.set(key, entry);
    if (entry.count > max) return res.status(429).json({ error: 'Too many requests. Please slow down.' });
    next();
  };
}
