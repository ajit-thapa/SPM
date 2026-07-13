import { Router } from 'express';
export const syncRouter = Router();
syncRouter.get('/events', async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
  const keepAlive = setInterval(() => res.write(': ping

'), 15000);
  const payload = { type: 'metrics.refresh', timestamp: new Date().toISOString(), userId: req.user?.id ?? null };
  res.write(`data: ${JSON.stringify(payload)}

`);
  req.on('close', () => clearInterval(keepAlive));
});
