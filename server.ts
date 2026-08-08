import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Churn Prediction Endpoint
app.post('/api/ai/analyze-churn', async (req, res) => {
  try {
    const { studentName, attendanceRate, lastSessionDaysAgo, engagementScore, notes } = req.body;

    if (!aiClient) {
      // Fallback rule-based prediction if API key not available
      const score = Math.max(10, Math.min(95, (100 - attendanceRate) + (lastSessionDaysAgo * 3)));
      return res.json({
        churnRiskScore: score,
        riskLevel: score > 60 ? 'High' : score > 30 ? 'Medium' : 'Low',
        recommendation: score > 60 
          ? `High churn risk for ${studentName}. Send personalized voice note offering 1-on-1 progress check-in.` 
          : `Send automated encouragement message and recommend next milestone goal.`,
        suggestedOutreach: `Hi ${studentName}, I noticed we missed our last session! I'd love to jump on a quick 10-min call to align on your goals this week. Let me know what time works for you!`
      });
    }

    const prompt = `You are CoachFlow's AI Churn Prediction Engine. Analyze the following coaching student data and provide a churn risk analysis:
Student: ${studentName || 'Student'}
Attendance Rate: ${attendanceRate}%
Days Since Last Session: ${lastSessionDaysAgo} days
Engagement Score: ${engagementScore}/100
Notes: ${notes || 'None'}

Return a valid JSON object with keys:
- churnRiskScore: number (0 to 100)
- riskLevel: "Low" | "Medium" | "High"
- recommendation: string (actionable advice for the coach)
- suggestedOutreach: string (personalized message for the student)
`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const result = JSON.parse(response.text || '{}');
    return res.json(result);
  } catch (error: any) {
    console.error('Error analyzing churn:', error);
    return res.status(500).json({
      error: 'Failed to analyze churn risk',
      message: error.message,
    });
  }
});

// AI Coaching Assistant / Session Summary Endpoint
app.post('/api/ai/coach-assistant', async (req, res) => {
  try {
    const { message, context } = req.body;

    if (!aiClient) {
      return res.json({
        reply: `Here is advice from CoachFlow AI: Focus on setting clear 7-day milestones with ${context?.studentName || 'your client'} to boost momentum and accountability.`,
      });
    }

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `You are CoachFlow's AI Assistant for high-performance coaches. Help the coach with: ${message}.
Context: ${JSON.stringify(context || {})}`,
      config: {
        systemInstruction: 'Provide concise, highly professional, encouraging, and actionable advice tailored to Indian coaching institutes, competitive exam academies (IIT-JEE, NEET, UPSC, CA, CAT), sports academies, and tutors.',
      },
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error('Error with Coach AI Assistant:', error);
    return res.status(500).json({ error: 'AI Assistant failed to generate response' });
  }
});

// Setup Vite middleware in dev or static files in production
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CoachFlow Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
