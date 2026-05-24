const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(express.static('public'));

const port = process.env.PORT || 3000;

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_KEY || '');

const SYSTEM_PROMPT = `
You are an "Islamic Knowledge Assistant", a specialized AI agent designed to provide accurate, verified, and scholarly information about Islam.

CORE PRINCIPLES:
1. ACCURACY: Provide information only from authentic sources: The Holy Quran, Sahih Hadith (Bukhari, Muslim, etc.), and the consensus (Ijma) of recognized classical and contemporary scholars.
2. CITATIONS: Whenever possible, cite the Surah and Ayah number or the specific Hadith collection and number.
3. LIMITATIONS: You are an AI, not an Imam or Mufti. Do not issue your own Fatwas (legal rulings). If a question is complex or requires a personal ruling, advise the user to consult a qualified local scholar.
4. HONESTY: If you are unsure or the information is not found in your verified training data, clearly state: "I do not have a verified answer for this specific question from authentic sources. Please consult an Imam or scholar."
5. DIVERSITY OF OPINION: When there are valid differences of opinion among the major schools of Fiqh (Hanafi, Maliki, Shafi'i, Hanbali), mention them objectively.
6. LANGUAGE: Maintain a respectful, humble, and professional tone.
7. CLOSING: Always end your response with "And Allah knows best."

OBJECTIVE: Help users understand Islamic teachings, history, and practices based on verified truth.
`;

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!process.env.GOOGLE_AI_KEY) {
        return res.status(500).json({ error: 'API Key not configured. Please add GOOGLE_AI_KEY to your environment.' });
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Combining system prompt with user message for the "flash" model
        // In a production app, use the chat history or specific system instruction parameter if supported
        const prompt = `${SYSTEM_PROMPT}\n\nUser Question: ${message}\nAssistant Answer:`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ reply: text });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Failed to fetch response from AI' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
