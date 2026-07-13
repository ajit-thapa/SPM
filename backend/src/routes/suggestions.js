import { Router } from 'express';
import { z } from 'zod';
import { createSuggestionRecord } from '../lib/supabaseAdmin.js';
const schema = z.object({ project_id: z.string(), source: z.string(), suggestion_type: z.string(), payload: z.any(), status: z.string().default('pending_approval') });
export const suggestionsRouter = Router();
suggestionsRouter.post('/', async (req, res) => { const parsed = schema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Invalid suggestion' }); const result = await createSuggestionRecord(parsed.data); res.json(result); });
