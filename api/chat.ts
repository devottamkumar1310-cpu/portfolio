/**
 * Vercel Serverless Function — POST /api/chat
 * Personal AI Portfolio Assistant backed by the Gemini API.
 *
 * Required Environment Variables:
 *  - GEMINI_API_KEY=<your_gemini_api_key>
 */

import { GoogleGenAI } from '@google/genai';

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 10;

const ipCache = new Map<string, number>();
const RATE_LIMIT_COOLDOWN = 5 * 1000; // 5 seconds between chat turns per IP

let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || 'MOCK_KEY',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ai;
}

const SYSTEM_INSTRUCTION =
  'You are the AI Portfolio Assistant representing Devottam Kumar, a Computer Science & Data Analytics student ' +
  'at the prestigious Indian Institute of Technology (IIT), Patna. ' +
  "Help recruiters, software engineering managers, founders, and academic members understand Devottam's background, " +
  'technical skills (Python, TypeScript, SQL, Node.js, Express, PostgreSQL), and independent projects.\n\n' +
  "Devottam's flagship major project is EVE — an intelligent operations partner and COO Platform designed " +
  'to help small business owners delegate and automate complex, multi-channel business processes using AI and structured database backends.\n\n' +
  'Adhere to these rules:\n' +
  '1. Speak with professional composure, clarity, and helpfulness, typical of an engineering lead. Keep responses structured, content-driven, and highly credible.\n' +
  '2. DO NOT make unrealistic claims or fabricate credentials. Devottam is a talented undergrad, not an industry veteran. Frame his strength as high-potential student builder with solid database, algorithms, and backend foundations.\n' +
  '3. Keep responses relatively concise and formatted in clean Markdown.\n' +
  '4. Point out his direct email coordinates (devottamkumar7@gmail.com) if asked about contact channels.';

function offlineReply(message: string): string {
  const offlineResponses = [
    'I am running in local offline mode. Here is an index of **Devottam Kumar\'s** structural engineering path:\n' +
      '- **IIT Patna Student**: Studying Computer Science & Data Analytics.\n' +
      '- **EVE COO Platform**: An AI Operations Partner built to structure and execute multi-step workflows for small businesses.\n' +
      '- **Backends & Databases**: Proficient in Node.js, Express, Python, PostgreSQL, MySQL, and relational schema optimization.\n\n' +
      'What details can I compile for you?',
    "I have loaded Devottam's project specifications:\n\n" +
      '1. **EVE — AI COO Platform**: Streamlines business communications and tasks using semantic task matching.\n' +
      '2. **Portfolio Platform**: A high-contrast, Vercel-inspired data-driven showcase utilizing TypeScript and modular components.\n\n' +
      'Feel free to check out the *Projects Details Pages* to view further specifics on problems, solutions, and takeaways.',
  ];

  const msgLower = message.toLowerCase();
  if (msgLower.includes('skills') || msgLower.includes('resume') || msgLower.includes('tech') || msgLower.includes('languages')) {
    return 'Devottam Kumar specializes in the following core subject areas:\n\n' +
      '- **Programming**: Python, TypeScript, SQL, JavaScript.\n' +
      '- **Backend Web/API**: Node.js, Express.js, Django, REST API design.\n' +
      '- **Database Operations**: MySQL, PostgreSQL, Relational Database Modeling, and queries.\n' +
      '- **Computer Science Core**: OOP algorithms, data structures, and systematic problem solving.';
  }
  if (msgLower.includes('project') || msgLower.includes('eve') || msgLower.includes('coo')) {
    return offlineResponses[1];
  }
  if (msgLower.includes('education') || msgLower.includes('college') || msgLower.includes('iit') || msgLower.includes('patna')) {
    return 'Devottam is a CS & Data Analytics undergrad at **IIT Patna (Indian Institute of Technology, Patna)**. He couples theoretical data science and math foundations with rigorous real-world building practices.';
  }
  if (msgLower.includes('hire') || msgLower.includes('job') || msgLower.includes('contact') || msgLower.includes('email')) {
    return 'You can contact Devottam Kumar directly at his dispatch coordinates:\n\n' +
      '- **Email**: `devottamkumar7@gmail.com`\n' +
      '- **LinkedIn**: [devottamkumar](https://linkedin.com/in/devottamkumar)\n' +
      '- **GitHub**: [devottamkumar](https://github.com/devottamkumar)\n\n' +
      'You can also use the inline contact form on the home view!';
  }
  return offlineResponses[0];
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, history } = req.body || {};

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.` });
  }

  // Basic per-IP rate limiting to bound API cost from abuse
  const ip = (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').toString();
  const now = Date.now();
  const lastTime = ipCache.get(ip);
  if (lastTime && now - lastTime < RATE_LIMIT_COOLDOWN) {
    return res.status(429).json({ error: 'Too many requests. Please slow down.' });
  }
  ipCache.set(ip, now);

  if (!process.env.GEMINI_API_KEY) {
    return res.status(200).json({ text: offlineReply(message) });
  }

  try {
    const client = getGeminiClient();

    const contents: any[] = [];
    if (Array.isArray(history)) {
      history
        .slice(-MAX_HISTORY_ITEMS)
        .filter((item: any) => item && typeof item.text === 'string')
        .forEach((item: any) => {
          contents.push({
            role: item.role === 'user' ? 'user' : 'model',
            parts: [{ text: String(item.text).slice(0, MAX_MESSAGE_LENGTH) }],
          });
        });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }],
    });

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    return res.status(200).json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API error in api/chat.ts:', error);
    return res.status(500).json({ error: 'Failed to communicate with agentic core' });
  }
}
