import { createClient } from '@supabase/supabase-js';
const url = process.env.SUPABASE_URL;
const anon = process.env.SUPABASE_ANON_KEY;
export async function requireUser(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!url || !anon) return res.status(500).json({ error: 'Missing Supabase auth environment' });
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing bearer token' });
  const token = authHeader.replace('Bearer ', '');
  const client = createClient(url, anon, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } });
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) return res.status(401).json({ error: 'Invalid user token' });
  req.user = data.user;
  next();
}
