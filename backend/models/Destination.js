const fs = require('fs');
const path = require('path');

const REQUIRED_FIELDS = [
  'id', 'name', 'country', 'city', 'lat', 'lng', 'summary',
  'image', 'priceIndicative', 'bestSeason', 'highlights', 'aliases',
];

const seedPath = path.join(__dirname, '..', 'data', 'destinations.seed.json');
const raw = JSON.parse(fs.readFileSync(seedPath, 'utf-8'));

raw.forEach((entry) => {
  const missing = REQUIRED_FIELDS.filter((field) => entry[field] === undefined);
  if (missing.length > 0) {
    throw new Error(`Invalid destination "${entry.id || '?'}": missing field(s) ${missing.join(', ')}`);
  }
});

const destinations = raw;
const byId = new Map(destinations.map((d) => [d.id, d]));

const getAll = () => destinations;

const getById = (id) => byId.get(id);

// Substring match against name/city/country/aliases. Returns the first match or undefined.
const findByNameOrAlias = (text) => {
  const normalized = text.toLowerCase();
  return destinations.find((d) => {
    const candidates = [d.name, d.city, d.country, ...d.aliases];
    return candidates.some((candidate) => normalized.includes(candidate.toLowerCase()));
  });
};

module.exports = { getAll, getById, findByNameOrAlias };
