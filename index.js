import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai'; 
// Required for ES modules to get __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();

// Set up EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/about', (req, res) => {
  res.render('about');
});


app.post('/submit', async (req, res) => {
  const { text } = req.body;

  const prompt = `Turn these notes into exactly 5 flashcards as a JSON array.
Each item: { "q": "...", "a": "..." }.
Notes:
${text}`;

  try {
    // Initialize OpenAI client with your API key
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    // Send request to OpenAI
    const aiResponse = await client.chat.completions.create({
      model: 'gpt-4o-mini', // lightweight, cheaper model
      messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: prompt }
      ]
    });

    const raw = aiResponse.choices?.[0]?.message?.content ?? '';

    // Try to parse JSON output
    let cards = null;
    try {
      cards = JSON.parse(raw);
    } catch {
      const match = raw.match(/\[[\s\S]*\]/);
      if (match) {
        try { cards = JSON.parse(match[0]); } catch {}
      }
    }

    return res.render('flash', {
      input: text,
      output: raw,
      cards
    });

  } catch (err) {
    console.error('OpenAI error:', err?.response?.data || err.message);
    return res.status(500).render('flash', {
      input: text,
      output: 'Sorry, the AI request failed.',
      cards: null
    });
  }
});


// Use Render-assigned port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
