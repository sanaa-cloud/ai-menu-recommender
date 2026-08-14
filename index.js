const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { menuItems, filterMenuItems, getMenuItemById, recommendMenuItems } = require('./data');

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/index.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

function buildRecommendationScore(item, userInput = {}) {
  const {
    mood = '',
    dietary = [],
    cuisine = '',
    budget = Number.MAX_SAFE_INTEGER,
    occasion = '',
    timeOfDay = ''
  } = userInput;

  let score = 0;
  const normalizedMood = String(mood).toLowerCase();
  const normalizedCuisine = String(cuisine).toLowerCase();
  const normalizedOccasion = String(occasion).toLowerCase();
  const normalizedTime = String(timeOfDay).toLowerCase();

  if (foodMatches(item, normalizedMood)) score += 20;
  if (normalizedCuisine && item.cuisine.toLowerCase().includes(normalizedCuisine)) score += 18;
  if (normalizedOccasion && item.moodTags.some((tag) => tag.toLowerCase().includes(normalizedOccasion))) score += 12;
  if (normalizedTime && item.moodTags.some((tag) => tag.toLowerCase().includes(normalizedTime))) score += 8;

  dietary.forEach((entry) => {
    if (item.dietary.some((diet) => diet.toLowerCase().includes(String(entry).toLowerCase()))) {
      score += 12;
    }
  });

  if (item.price <= Number(budget)) score += 8;
  if (item.spiceLevel <= 2) score += 4;

  return score;
}

function foodMatches(item, mood) {
  if (!mood) return true;
  const moodTokens = mood.split(/\s+/);
  return moodTokens.some((token) =>
    item.moodTags.some((tag) => tag.toLowerCase().includes(token)) ||
    item.tags.some((tag) => tag.toLowerCase().includes(token)) ||
    item.category.toLowerCase().includes(token)
  );
}

function extractJsonFromText(text) {
  const match = text.match(/```json\s*([\s\S]*?)```|\{[\s\S]*\}/);
  if (!match) return null;
  const candidate = match[1] || match[0];
  try {
    return JSON.parse(candidate);
  } catch (error) {
    return null;
  }
}

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'ai-menu-recommender-backend',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/categories', (req, res) => {
  const categories = [...new Set(menuItems.map((item) => item.category))].sort();
  res.json({ categories });
});

app.get('/api/menu', (req, res) => {
  const { category, dietary, search, maxPrice, cuisine } = req.query;
  const dietaryList = typeof dietary === 'string' ? dietary.split(',').map((entry) => entry.trim()).filter(Boolean) : [];
  const filtered = filterMenuItems({
    category,
    dietary: dietaryList,
    search,
    maxPrice: maxPrice || Number.MAX_SAFE_INTEGER,
    cuisine
  });

  res.json({
    count: filtered.length,
    items: filtered
  });
});

app.get('/api/menu/:id', (req, res) => {
  const item = getMenuItemById(req.params.id);

  if (!item) {
    return res.status(404).json({ error: 'Menu item not found' });
  }

  return res.json({ item });
});

app.post('/api/recommend', async (req, res) => {
  const raw = req.body || {};
  const payload = {
    mood: raw.mood || 'balanced',
    dietary: Array.isArray(raw.dietary) ? raw.dietary : [],
    cuisine: raw.cuisine || '',
    category: raw.category || '',
    budget: Number(raw.budget) || 25,
    occasion: raw.occasion || 'lunch',
    timeOfDay: raw.timeOfDay || 'day'
  };

  let recommendations = recommendMenuItems({
    mood: payload.mood,
    dietary: payload.dietary,
    budget: payload.budget,
    cuisine: payload.cuisine,
    category: payload.category,
    occasion: payload.occasion,
    maxItems: Number(raw.maxItems) || 3,
    requestSeed: Date.now() + Math.random() * 1000
  });

  let source = 'scoring';

  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_api_key_here') {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const prompt = `You are a restaurant menu assistant. Based on this request: ${JSON.stringify(payload, null, 2)}\nRecommend 3 items from this menu list. Return valid JSON only with this structure: {"recommendations":[{"id": number, "reason": "short reason"}]}.\nMenu:\n${JSON.stringify(menuItems, null, 2)}`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const parsed = extractJsonFromText(text);

      if (parsed && Array.isArray(parsed.recommendations)) {
        const recommendedIds = parsed.recommendations.map((item) => item.id);
        const aiRecommendations = menuItems.filter((item) => recommendedIds.includes(item.id));
        if (aiRecommendations.length > 0) {
          recommendations = aiRecommendations.map((item) => ({
            ...item,
            reason: parsed.recommendations.find((entry) => entry.id === item.id)?.reason || 'Suggested based on your preferences.'
          }));
          source = 'gemini';
        }
      }
    } catch (error) {
      console.warn('Gemini recommendation failed, using local scoring fallback:', error.message);
    }
  }

  res.json({
    source,
    message: 'Menu recommendations generated successfully.',
    recommendations
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong on the server.'
  });
});

app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API route not found' });
  }

  return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`AI menu recommender fullstack app running on http://localhost:${port}`);
  });
}

module.exports = app;
