import { GoogleGenerativeAI } from '@google/generative-ai';
const toolSpecs = [
  { name: 'create_task', description: 'Creates a new task under a specific project', parameters: { type: 'object', properties: { project_id: { type: 'string' }, title: { type: 'string' }, description: { type: 'string' }, priority: { type: 'string', enum: ['low', 'medium', 'high', 'urgent'] }, due_date: { type: 'string' } }, required: ['project_id', 'title'] } },
  { name: 'generate_project_plan', description: 'Generates 5-15 structured subtasks for a new project based on its name and description', parameters: { type: 'object', properties: { project_name: { type: 'string' }, project_description: { type: 'string' } }, required: ['project_name'] } }
];
export async function planWithGemini(input) {
  if (!process.env.GEMINI_API_KEY) return { provider: 'gemini', mode: 'mock', suggestions: ['Define scope', 'Create milestones', 'Assign owners', 'Review dependencies'] };
  const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = client.getGenerativeModel({ model: 'gemini-1.5-pro' });
  const prompt = `Break this into concise actionable tasks and return bullet points only: ${input.message}`;
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const suggestions = text.split('
').map(line => line.replace(/^[-*\d.\s]+/, '').trim()).filter(Boolean).slice(0, 12);
  return { provider: 'gemini', mode: 'live', text, suggestions, tools: toolSpecs };
}
