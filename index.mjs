import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAnswer } from './chat.mjs';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '24kb' }));
const windowMs = 60_000;
const limits = new Map();
app.use('/api/chat', (req, res, next) => {
  const key = req.ip;
  const now = Date.now();
  const state = limits.get(key);
  if (!state || now > state.reset) limits.set(key, { count: 1, reset: now + windowMs });
  else if (++state.count > 35) return res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
  if (limits.size > 5000) for (const [k, item] of limits) if (now > item.reset) limits.delete(k);
  next();
});
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'egemen-cv-chatbot' }));
app.post('/api/chat', async (req, res) => {
  const { message, history = [] } = req.body || {};
  if (typeof message !== 'string' || message.trim().length < 1 || message.length > 500)
    return res.status(400).json({ error: 'Please send a message of 1–500 characters.' });
  if (!Array.isArray(history)) return res.status(400).json({ error: 'Invalid conversation history.' });
  const result = await getAnswer(message.trim(), history);
  return res.json(result);
});

const dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(dirname, '..', 'dist');
app.use(express.static(dist, { maxAge: '1h', etag: true }));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Endpoint not found' });
  res.sendFile(path.join(dist, 'index.html'));
});
const port = Number(process.env.PORT || 10000);
app.listen(port, '0.0.0.0', () => console.log(`Portfolio running on port ${port}`));
