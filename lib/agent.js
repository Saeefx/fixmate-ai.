const KEYWORDS = {
  Plumbing: ["tap", "leak", "pipe", "sink", "toilet", "drain", "water", "shower", "cistern", "plumb", "blocked"],
  Electrical: ["socket", "wire", "wiring", "electric", "spark", "breaker", "fuse", "light", "power", "bulb", "shock", "switch"],
  "Air Conditioning": ["ac", "air condition", "aircon", "cooling", "cooler", "split unit", "compressor", "freezing"],
  "Appliance Repair": ["fridge", "freezer", "washing machine", "oven", "microwave", "cooker", "appliance", "dryer", "dishwasher"],
  Carpentry: ["door", "cabinet", "wardrobe", "wood", "furniture", "hinge", "shelf", "carpent", "drawer"],
  Painting: ["paint", "repaint", "wall", "ceiling", "peeling", "stain"],
};

export const CATEGORIES = Object.keys(KEYWORDS);

export function detectCategory(text) {
  const t = String(text || "").toLowerCase();
  let best = { category: "General Repairs", hits: 0 };
  for (const [category, words] of Object.entries(KEYWORDS)) {
    const hits = words.filter((w) => t.includes(w)).length;
    if (hits > best.hits) best = { category, hits };
  }
  return best.category;
}

export function detectUrgency(text) {
  const t = String(text || "").toLowerCase();
  if (/(spark|flood|burst|smoke|gas|burning|shock|no power|emergency)/.test(t)) return "Emergency";
  if (/(leak|drip|not cooling|broken|blocked|damp|slow)/.test(t)) return "This week";
  return "Flexible";
}

const BASE_LABOUR = {
  Plumbing: 17000,
  Electrical: 15000,
  "Air Conditioning": 26000,
  "Appliance Repair": 19000,
  Carpentry: 21000,
  Painting: 28000,
  "General Repairs": 14000,
};

export function estimateQuote(provider, request) {
  const base = BASE_LABOUR[request.category] || 14000;
  const factor = (provider.rate || 8000) / 8000;
  const jitter = 0.9 + ((provider.jobs % 7) / 7) * 0.25;
  const labour = Math.round((base * factor * jitter) / 500) * 500;
  const materials = Math.round((labour * 0.28) / 500) * 500;
  const inspection = ["Air Conditioning", "Appliance Repair"].includes(request.category) ? 5000 : 0;
  return {
    labour,
    materials,
    inspection,
    note:
      inspection > 0
        ? `Diagnostic visit included, then ${request.category.toLowerCase()} repair with parts quoted separately where needed.`
        : `Labour and standard parts for this ${request.category.toLowerCase()} job. Extra parts confirmed before fitting.`,
  };
}
