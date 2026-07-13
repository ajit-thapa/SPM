export function requestLogger(req, res, next) {
  const started = Date.now();
  res.on('finish', () => {
    const payload = { type: 'http.request', method: req.method, path: req.path, status: res.statusCode, ms: Date.now() - started, userId: req.user?.id || null, ip: req.ip, ua: req.header('user-agent') || null };
    if (process.env.LOG_REQUESTS === 'json') console.log(JSON.stringify(payload));
    else if (process.env.LOG_REQUESTS === 'on') console.log(`${payload.method} ${payload.path} -> ${payload.status} in ${payload.ms}ms user=${payload.userId || '-'} ip=${payload.ip}`);
  });
  next();
}
