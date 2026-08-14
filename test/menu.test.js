const test = require('node:test');
const assert = require('node:assert/strict');
const { recommendMenuItems } = require('../data');
const { getMenuDataMode } = require('../index');

test('app defaults to local data mode when MongoDB is not configured', () => {
  const original = process.env.MONGO_URI;
  delete process.env.MONGO_URI;

  assert.equal(getMenuDataMode(), 'local');

  if (original === undefined) {
    delete process.env.MONGO_URI;
  } else {
    process.env.MONGO_URI = original;
  }
});

test('recommendMenuItems returns filtered items with prices and reasons', () => {
  const result = recommendMenuItems({
    mood: 'healthy',
    dietary: ['vegetarian'],
    category: 'salads',
    budget: 25,
    occasion: 'lunch',
    maxItems: 3
  });

  assert.ok(Array.isArray(result));
  assert.ok(result.length > 0);
  assert.ok(result.every((item) => Number(item.price) <= 25));
  assert.ok(result.every((item) => item.category === 'salads'));
  assert.ok(result.every((item) => typeof item.price === 'number'));
  assert.ok(result.every((item) => item.reason && typeof item.reason === 'string'));
});

test('recommendMenuItems varies suggestions across repeated runs for the same request', () => {
  const runs = Array.from({ length: 12 }, () => recommendMenuItems({
    mood: 'healthy',
    dietary: ['vegetarian'],
    budget: 25,
    occasion: 'lunch',
    maxItems: 3
  }).map((item) => item.id).join('|'));

  assert.ok(new Set(runs).size > 1, 'recommendations should vary instead of repeating the same top items every time');
});
