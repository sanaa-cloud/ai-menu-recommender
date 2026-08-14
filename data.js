const menuItems = [
  {
    id: 1,
    name: 'Citrus Salmon Bowl',
    category: 'bowls',
    description: 'Grilled salmon with brown rice, avocado, greens, and orange sesame dressing.',
    price: 18.5,
    cuisine: 'healthy-fusion',
    dietary: ['high-protein', 'gluten-free'],
    tags: ['fresh', 'protein-rich', 'light'],
    spiceLevel: 1,
    moodTags: ['healthy', 'energizing', 'balanced'],
    ingredients: ['salmon', 'brown rice', 'avocado', 'spinach', 'orange dressing'],
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'Spicy Tikka Wrap',
    category: 'wraps',
    description: 'Char-grilled chicken wrapped with crunchy slaw and mint yogurt in a warm tortilla.',
    price: 16.0,
    cuisine: 'indian-inspired',
    dietary: ['high-protein'],
    tags: ['spicy', 'savory', 'comfort'],
    spiceLevel: 3,
    moodTags: ['comfort', 'bold', 'hearty'],
    ingredients: ['chicken', 'tortilla', 'slaw', 'mint yogurt', 'spices'],
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'Truffle Mushroom Pasta',
    category: 'pasta',
    description: 'Creamy pasta tossed with roasted mushrooms, parmesan, and black pepper.',
    price: 19.0,
    cuisine: 'italian',
    dietary: ['vegetarian'],
    tags: ['comfort', 'rich', 'classic'],
    spiceLevel: 0,
    moodTags: ['cozy', 'satisfying', 'indulgent'],
    ingredients: ['pasta', 'mushrooms', 'parmesan', 'cream', 'truffle oil'],
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'Garden Veggie Pizza',
    category: 'pizza',
    description: 'Thin-crust pizza loaded with seasonal vegetables, mozzarella, and basil pesto.',
    price: 17.5,
    cuisine: 'italian',
    dietary: ['vegetarian'],
    tags: ['shareable', 'fresh', 'classic'],
    spiceLevel: 0,
    moodTags: ['casual', 'fun', 'family-friendly'],
    ingredients: ['pizza crust', 'mozzarella', 'zucchini', 'peppers', 'basil pesto'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    name: 'Mango Chili Tofu Salad',
    category: 'salads',
    description: 'Crisp greens, grilled tofu, mango, cucumber, and a sweet chili vinaigrette.',
    price: 15.5,
    cuisine: 'asian-inspired',
    dietary: ['vegan', 'gluten-free'],
    tags: ['fresh', 'light', 'crunchy'],
    spiceLevel: 2,
    moodTags: ['refreshing', 'bright', 'clean'],
    ingredients: ['tofu', 'greens', 'mango', 'cucumber', 'chili vinaigrette'],
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    name: 'BBQ Chicken Burger',
    category: 'burgers',
    description: 'Juicy grilled chicken burger with cheddar, slaw, and smoky BBQ sauce.',
    price: 17.0,
    cuisine: 'american',
    dietary: ['high-protein'],
    tags: ['hearty', 'savory', 'smoky'],
    spiceLevel: 1,
    moodTags: ['satisfying', 'casual', 'comfort'],
    ingredients: ['chicken', 'bun', 'cheddar', 'slaw', 'BBQ sauce'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    name: 'Protein Power Shake',
    category: 'drinks',
    description: 'Banana, almond milk, protein powder, peanut butter, and oats blended smooth.',
    price: 8.5,
    cuisine: 'wellness',
    dietary: ['vegetarian', 'high-protein'],
    tags: ['quick', 'energizing', 'healthy'],
    spiceLevel: 0,
    moodTags: ['quick', 'active', 'light'],
    ingredients: ['banana', 'almond milk', 'protein', 'peanut butter', 'oats'],
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 8,
    name: 'Crispy Tofu Rice Bowl',
    category: 'bowls',
    description: 'Sesame rice, crispy tofu, edamame, pickled vegetables, and ginger-soy glaze.',
    price: 16.5,
    cuisine: 'asian',
    dietary: ['vegan'],
    tags: ['crispy', 'umami', 'filling'],
    spiceLevel: 1,
    moodTags: ['satisfying', 'balanced', 'savory'],
    ingredients: ['tofu', 'rice', 'edamame', 'pickled vegetables', 'ginger glaze'],
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 9,
    name: 'Lemon Herb Chicken Salad',
    category: 'salads',
    description: 'Roasted chicken, greens, quinoa, feta, cucumbers, and lemon dressing.',
    price: 16.0,
    cuisine: 'mediterranean',
    dietary: ['high-protein'],
    tags: ['fresh', 'clean', 'light'],
    spiceLevel: 0,
    moodTags: ['bright', 'refreshing', 'healthy'],
    ingredients: ['chicken', 'quinoa', 'greens', 'feta', 'lemon dressing'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 10,
    name: 'Firecracker Noodles',
    category: 'noodles',
    description: 'Stir-fried noodles with chili garlic sauce, vegetables, and a choice of protein.',
    price: 18.0,
    cuisine: 'thai-inspired',
    dietary: ['high-protein'],
    tags: ['spicy', 'savory', 'bold'],
    spiceLevel: 4,
    moodTags: ['energetic', 'adventurous', 'comfort'],
    ingredients: ['noodles', 'vegetables', 'chili sauce', 'soy', 'protein'],
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 11,
    name: 'Avocado Toast Deluxe',
    category: 'breakfast',
    description: 'Sourdough toast with smashed avocado, feta, tomato, chili flakes, and herbs.',
    price: 12.5,
    cuisine: 'modern-cafe',
    dietary: ['vegetarian'],
    tags: ['easy', 'fresh', 'quick'],
    spiceLevel: 1,
    moodTags: ['light', 'cozy', 'simple'],
    ingredients: ['sourdough', 'avocado', 'feta', 'tomato', 'herbs'],
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 12,
    name: 'Berry Yogurt Parfait',
    category: 'desserts',
    description: 'Layered yogurt, granola, and mixed berries with honey drizzle.',
    price: 9.5,
    cuisine: 'wellness',
    dietary: ['vegetarian'],
    tags: ['sweet', 'light', 'quick'],
    spiceLevel: 0,
    moodTags: ['happy', 'fresh', 'satisfying'],
    ingredients: ['yogurt', 'granola', 'berries', 'honey'],
    image: 'https://images.unsplash.com/photo-1488477181946-6428e0291777?auto=format&fit=crop&w=900&q=80'
  }
];

const normalize = (value = '') => String(value).toLowerCase().trim();

function matchesDietary(item, dietaryList = []) {
  if (!dietaryList.length) return true;

  return dietaryList.every((entry) => {
    const normalizedEntry = normalize(entry);
    return item.dietary.some((diet) => normalize(diet).includes(normalizedEntry));
  });
}

function foodMatches(item, mood) {
  if (!mood) return true;

  const moodTokens = String(mood).toLowerCase().split(/\s+/).filter(Boolean);
  if (!moodTokens.length) return true;

  return moodTokens.some((token) =>
    item.moodTags.some((tag) => tag.toLowerCase().includes(token)) ||
    item.tags.some((tag) => tag.toLowerCase().includes(token)) ||
    item.category.toLowerCase().includes(token)
  );
}

function recommendMenuItems({ mood = '', dietary = [], budget = 25, cuisine = '', occasion = '', maxItems = 3, category = '', requestSeed = null } = {}) {
  const normalizedCuisine = normalize(cuisine);
  const normalizedOccasion = normalize(occasion);
  const normalizedCategory = normalize(category);
  const effectiveSeed = Number.isFinite(Number(requestSeed)) ? Number(requestSeed) : Date.now() + Math.random() * 1000;
  const rotation = Math.abs(Math.round((effectiveSeed + Math.random() * 1000) % 97));

  const scoredItems = menuItems
    .filter((item) => Number(item.price) <= Number(budget))
    .filter((item) => !normalizedCategory || normalize(item.category) === normalizedCategory)
    .map((item) => {
      let score = 0;

      const moodMatch = foodMatches(item, mood) ? 24 : 0;
      const dietaryMatch = matchesDietary(item, dietary) ? 18 : 0;
      const cuisineMatch = normalizedCuisine && normalize(item.cuisine).includes(normalizedCuisine) ? 16 : 0;
      const occasionMatch = normalizedOccasion && item.moodTags.some((tag) => normalize(tag).includes(normalizedOccasion)) ? 12 : 0;
      const priceGap = Math.abs(Number(item.price) - Number(budget));
      const priceFit = Math.max(0, 10 - priceGap / 2);
      const spiceFit = item.spiceLevel <= 2 ? 6 : 0;
      const categoryMatch = normalizedCategory && normalize(item.category) === normalizedCategory ? 8 : 0;
      const diversityBoost = (((item.id * 17) + rotation) % 11) - 5;

      score = moodMatch + dietaryMatch + cuisineMatch + occasionMatch + priceFit + spiceFit + categoryMatch + diversityBoost;

      let reason = `Matches your ${mood || 'current'} preference and stays within your budget.`;
      if (matchesDietary(item, dietary)) {
        reason = `Fits your ${dietary.join(', ')} preference while staying within budget.`;
      }
      if (foodMatches(item, mood)) {
        reason += ` It also matches the ${mood} mood.`;
      }
      if (normalizedCuisine && normalize(item.cuisine).includes(normalizedCuisine)) {
        reason += ` The ${item.cuisine} flavor profile is a strong fit.`;
      }
      reason += ` Price: $${Number(item.price).toFixed(2)}.`;

      return { ...item, score, reason };
    })
    .sort((a, b) => b.score - a.score || a.price - b.price);

  const uniqueResults = [];
  const seenCategories = new Set();

  for (const item of scoredItems) {
    if (uniqueResults.length >= Number(maxItems)) break;
    if (seenCategories.has(item.category)) continue;
    uniqueResults.push(item);
    seenCategories.add(item.category);
  }

  if (uniqueResults.length < Number(maxItems)) {
    for (const item of scoredItems) {
      if (uniqueResults.length >= Number(maxItems)) break;
      if (!uniqueResults.some((selected) => selected.id === item.id)) {
        uniqueResults.push(item);
      }
    }
  }

  return uniqueResults.slice(0, Number(maxItems) || 3);
}

function filterMenuItems({ category, dietary, search, maxPrice, cuisine }) {
  return menuItems.filter((item) => {
    const matchesCategory = !category || normalize(item.category) === normalize(category);
    const matchesCuisine = !cuisine || normalize(item.cuisine).includes(normalize(cuisine));
    const matchesDietaryFilter = !dietary || dietary.length === 0 || matchesDietary(item, dietary);
    const matchesPrice = Number(item.price) <= Number(maxPrice || Number.MAX_SAFE_INTEGER);
    const query = normalize(search || '');
    const matchesSearch = !query || [item.name, item.description, item.category, ...item.tags, ...item.dietary]
      .join(' ')
      .toLowerCase()
      .includes(query);

    return matchesCategory && matchesCuisine && matchesDietaryFilter && matchesPrice && matchesSearch;
  });
}

function getMenuItemById(id) {
  return menuItems.find((item) => String(item.id) === String(id));
}

module.exports = {
  menuItems,
  filterMenuItems,
  getMenuItemById,
  recommendMenuItems
};
