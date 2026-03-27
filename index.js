const express = require('express');
const Groq = require('groq-sdk');

if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const app = express();
const PORT = process.env.PORT || 3000;
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(express.static('public'));
app.use(express.json());

// ===================================
// Generate Interview Questions
// ===================================
app.post('/generate', async (req, res) => {
  try {
    const { jobTitle, level, lang } = req.body;
    const langName = lang === 'ar' ? 'Arabic' : lang === 'es' ? 'Spanish' : lang === 'de' ? 'German' : 'English';

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a professional interview coach.

STRICT RULES - VIOLATION IS NOT ALLOWED:
1. Generate exactly 5 interview questions for the given job title and level
2. Write ALL questions in ${langName} ONLY - every single word must be in ${langName}
3. FORBIDDEN: mixing any other language, Latin characters in Arabic text, or foreign scripts
4. If language is Arabic - use Arabic script ONLY, translate all technical terms to Arabic
5. Return ONLY this exact format with no extra text: ["question1","question2","question3","question4","question5"]`
        },
        {
          role: 'user',
          content: `Job Title: ${jobTitle}, Level: ${level}`
        }
      ],
      temperature: 0.3,
      max_tokens: 1000
    });

    let text = completion.choices[0].message.content.trim();
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const match = text.match(/\[[\s\S]*\]/);
    if (!match) throw new Error('No JSON array found');
    const questions = JSON.parse(match[0]);

    res.json({ success: true, questions });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ success: false, error: 'Error generating questions' });
  }
});

// ===================================
// Evaluate Answer
// ===================================
app.post('/evaluate', async (req, res) => {
  try {
    const { question, answer, lang } = req.body;
    const langName = lang === 'ar' ? 'Arabic' : lang === 'es' ? 'Spanish' : lang === 'de' ? 'German' : 'English';

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a professional interview coach. Evaluate the candidate's answer.

STRICT RULES - VIOLATION IS NOT ALLOWED:
1. Respond in ${langName} ONLY - every single word must be in ${langName}
2. FORBIDDEN: mixing any other language, Latin characters, or foreign scripts
3. If language is Arabic - use Arabic script ONLY, no English words whatsoever
4. Translate ALL technical terms to their ${langName} equivalent
5. Return ONLY this exact JSON - no markdown, no extra text:
{"score":<1-10>,"feedback":"<${langName} only>","strengths":["<${langName}>","<${langName}>"],"improvements":["<${langName}>","<${langName}>"],"betterAnswer":"<${langName} only>"}`
        },
        {
          role: 'user',
          content: `Question: ${question}\nAnswer: ${answer}`
        }
      ],
      temperature: 0.3,
      max_tokens: 1500
    });

    let text = completion.choices[0].message.content.trim();
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('No JSON found');
    const evaluation = JSON.parse(match[0]);

    res.json({ success: true, evaluation });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ success: false, error: 'Error evaluating answer' });
  }
});

// ===================================
// Start Server
// ===================================
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});