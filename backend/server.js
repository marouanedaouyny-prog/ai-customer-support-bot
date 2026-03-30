const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'AI Support Bot API is running' });
});

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("ERROR: GEMINI_API_KEY not found in .env");
  process.exit(1);
}
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// Mock support documentation (In a real project, this would be indexed via a Vector DB)
const supportDocs = `
  Project Name: SkySaaS Automation
  Pricing: $29/mo for Starter, $99/mo for Pro.
  Support Hours: 24/7 via chat.
  Refund Policy: 30-day money-back guarantee.
`;

app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;
  
  const systemInstruction = `
    You are a professional customer support AI for SkySaaS Automation.
    Use the following documentation to answer the user's question:
    ---
    ${supportDocs}
    ---
    Guidelines:
    - Keep responses concise, friendly, and professional.
    - If you don't know the answer based on the documentation, politely ask them to contact support@skysaas.com or open a ticket.
    - Use Markdown for formatting (bold, lists) if needed.
    - If the user asks for pricing, mention the Starter ($29/mo) and Pro ($99/mo) plans.
  `;

  try {
    // Format history for Gemini if provided
    const chatHistory = (history || []).map(msg => ({
      role: msg.role === 'bot' ? 'model' : 'user',
      parts: [{ text: msg.text }],
    }));

    const chat = model.startChat({ 
      history: chatHistory,
      generationConfig: {
        maxOutputTokens: 500,
      },
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    res.json({ reply: response.text() });
  } catch (err) {
    console.error("API Error:", err.message);
    res.status(500).json({ error: "AI Bot failed to respond. Please try again later." });
  }
});

const PORT = 3001;
app.listen(PORT, () => console.log(`AI Support Bot API on port ${PORT}`));
