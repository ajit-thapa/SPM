import { Router } from 'express';
import { checkProviderHealth } from '../services/providerHealth.js';
export const healthRouter = Router();
healthRouter.get('/providers', async (_req, res) => { res.json(await checkProviderHealth()); });
