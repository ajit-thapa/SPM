import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
const server = new Server({ name: 'task-management-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });
server.setRequestHandler('tools/list', async () => ({ tools: [
  { name: 'get_tasks_by_project', description: 'Retrieves all tasks for a given project ID', inputSchema: { type: 'object', properties: { project_id: { type: 'string' } } } },
  { name: 'sync_external_task', description: 'Creates a task from Claude Code and syncs it to the dashboard', inputSchema: { type: 'object', properties: { title: { type: 'string' }, project_id: { type: 'string' }, code_context: { type: 'string' } } } }
] }));
const transport = new StdioServerTransport();
await server.connect(transport);
