import fs from "node:fs";
import path from "node:path";

const DATA_DIR = process.env.FIXMATE_DATA_DIR || path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "fixmate.json");

export function uid(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function seed() {
  return {
    providers: [
      { id: "p_tunde", name: "Tunde Bakare", trade: "Plumbing", area: "Lekki", rating: 4.8, jobs: 126, rate: 8000, verified: true, bio: "Residential plumbing specialist — leaks, installations and bathroom fit-outs.", skills: ["Leaks", "Pipes", "Water heaters"] },
      { id: "p_ngozi", name: "Ngozi Eze", trade: "Electrical", area: "Ikeja", rating: 4.9, jobs: 208, rate: 9500, verified: true, bio: "Certified electrician handling wiring, faults and safety inspections.", skills: ["Wiring", "Fault finding", "Sockets"] },
      { id: "p_samuel", name: "Samuel Adeyemi", trade: "Air Conditioning", area: "Yaba", rating: 4.7, jobs: 94, rate: 11000, verified: true, bio: "AC installation, servicing and gas top-ups for homes and small offices.", skills: ["Servicing", "Gas refill", "Installation"] },
      { id: "p_blessing", name: "Blessing Ojo", trade: "Appliance Repair", area: "Surulere", rating: 4.6, jobs: 71, rate: 9000, verified: true, bio: "Fridges, washing machines and ovens diagnosed and repaired at home.", skills: ["Fridges", "Washing machines", "Ovens"] },
      { id: "p_emeka", name: "Emeka Nwosu", trade: "Plumbing", area: "Gbagada", rating: 4.5, jobs: 63, rate: 7500, verified: false, bio: "Fast-response plumbing repairs across mainland Lagos.", skills: ["Leaks", "Drains", "Toilets"] },
      { id: "p_yusuf", name: "Yusuf Bello", trade: "Plumbing", area: "Surulere", rating: 4.6, jobs: 88, rate: 8200, verified: true, bio: "Pipework, pumps and general plumbing maintenance.", skills: ["Pumps", "Pipes", "Leaks"] },
      { id: "p_funmi", name: "Funmi Adebayo", trade: "Carpentry", area: "Victoria Island", rating: 4.8, jobs: 57, rate: 10000, verified: true, bio: "Custom carpentry, doors, wardrobes and furniture repairs.", skills: ["Doors", "Wardrobes", "Furniture"] },
      { id: "p_ibrahim", name: "Ibrahim Musa", trade: "Painting", area: "Lekki", rating: 4.4, jobs: 45, rate: 7000, verified: false, bio: "Interior and exterior painting with surface preparation.", skills: ["Interior", "Exterior", "Repairs"] },
    ],
    requests: [
      {
        id: "r_seed1",
        customer: "Ada Okafor",
        title: "Kitchen tap dripping",
        description: "My kitchen tap has been dripping for two days and the cabinet under the sink is getting damp.",
        category: "Plumbing",
        urgency: "This week",
        location: "Lekki",
        availability: "Tomorrow afternoon",
        status: "quotes",
        createdAt: "2026-12-08T09:20:00.000Z",
        transcript: [
          { role: "assistant", text: "Hi Ada 👋 What's broken or not working today?" },
          { role: "user", text: "My kitchen tap has been dripping for two days and the cabinet under the sink is getting damp." },
          { role: "assistant", text: "Got it — sounds like Plumbing. Where is the property?" },
          { role: "user", text: "Lekki" },
          { role: "assistant", text: "How urgent is it?" },
          { role: "user", text: "This week" },
          { role: "assistant", text: "When can someone be available?" },
          { role: "user", text: "Tomorrow afternoon" },
        ],
      },
      {
        id: "r_seed2",
        customer: "Ada Okafor",
        title: "AC not cooling",
        description: "The sitting room AC runs but blows warm air. It was last serviced over a year ago.",
        category: "Air Conditioning",
        urgency: "This week",
        location: "Yaba",
        availability: "This weekend",
        status: "completed",
        createdAt: "2026-11-19T11:00:00.000Z",
        completedAt: "2026-11-22T16:30:00.000Z",
        finalCost: 32500,
        rating: 5,
        providerName: "Samuel Adeyemi",
      },
      {
        id: "r_seed3",
        customer: "Ada Okafor",
        title: "Bedroom socket sparking",
        description: "One bedroom socket sparks when I plug in a charger. I've stopped using it.",
        category: "Electrical",
        urgency: "Emergency",
        location: "Ikeja",
        availability: "Tomorrow morning",
        status: "booked",
        createdAt: "2026-12-07T18:40:00.000Z",
      },
      {
        id: "r_seed4",
        customer: "Ada Okafor",
        title: "Bathroom sink blocked",
        description: "The bathroom sink drains very slowly and smells. I've tried a plunger.",
        category: "Plumbing",
        urgency: "This week",
        location: "Lekki",
        availability: "Tomorrow afternoon",
        status: "booked",
        createdAt: "2026-12-06T08:10:00.000Z",
      },
    ],
    quotes: [
      { id: "q_seed1", requestId: "r_seed1", providerId: "p_emeka", providerName: "Emeka Nwosu", trade: "Plumbing", labour: 15000, materials: 4500, inspection: 0, note: "Replace the tap cartridge and check the cabinet base. Parts included.", status: "pending", createdAt: "2026-12-08T10:05:00.000Z" },
      { id: "q_seed2", requestId: "r_seed1", providerId: "p_yusuf", providerName: "Yusuf Bello", trade: "Plumbing", labour: 18500, materials: 3000, inspection: 5000, note: "Inspection first, then cartridge and seal replacement.", status: "pending", createdAt: "2026-12-08T12:30:00.000Z" },
      { id: "q_seed3", requestId: "r_seed3", providerId: "p_ngozi", providerName: "Ngozi Eze", trade: "Electrical", labour: 14000, materials: 5500, inspection: 0, note: "Replace socket, check circuit load and test earthing.", status: "accepted", createdAt: "2026-12-07T19:15:00.000Z" },
    ],
    bookings: [
      { id: "b_seed1", requestId: "r_seed3", quoteId: "q_seed3", providerId: "p_ngozi", providerName: "Ngozi Eze", scheduledFor: "2026-12-10T09:00:00.000Z", total: 19500, status: "scheduled" },
      { id: "b_seed2", requestId: "r_seed4", providerId: "p_tunde", providerName: "Tunde Bakare", scheduledFor: "2026-12-10T14:00:00.000Z", total: 21000, status: "scheduled" },
    ],
  };
}

export function readDb() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch {
    const db = seed();
    writeDb(db);
    return db;
  }
}

export function writeDb(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

export function quoteTotal(q) {
  return Number(q.labour || 0) + Number(q.materials || 0) + Number(q.inspection || 0);
}

export function availabilityToDate(text) {
  const d = new Date();
  const t = String(text || "").toLowerCase();
  if (t.includes("today")) {
    d.setHours(15, 0, 0, 0);
    return d.toISOString();
  }
  d.setDate(d.getDate() + 1);
  if (t.includes("morning")) d.setHours(9, 0, 0, 0);
  else if (t.includes("afternoon")) d.setHours(14, 0, 0, 0);
  else d.setHours(10, 0, 0, 0);
  return d.toISOString();
}
