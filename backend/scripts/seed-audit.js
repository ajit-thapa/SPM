import 'dotenv/config';
import { createActivityLog } from '../src/lib/supabaseAdmin.js';
await createActivityLog({ user_id: null, project_id: null, task_id: null, action: 'seed.audit', details: { note: 'audit seed executed' } });
console.log('Audit seed complete');
