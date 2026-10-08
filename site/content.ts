// All text + data for Nova X (concept console, sample ₹ prices). Design: site/DESIGN.md.

export const IMG = "/images/nova-x";
export const LAUNCH = "2026-11-11T19:00:00+05:30"; // 11·11·26, 19:00 IST

export const chapters = [
  { id: "design", label: "Design" },
  { id: "light", label: "Light" },
  { id: "pad", label: "Pad" },
  { id: "games", label: "Games" },
  { id: "editions", label: "Editions" },
  { id: "preorder", label: "Pre-order" },
] as const;

export const hero = {
  line: "Launch-day energy for a console that doesn't exist.",
  title: "NOVA X",
  bar: [
    { k: "Launch", v: "11·11·26" },
    { k: "Picture", v: "Up to 8K · 120 fps" },
    { k: "Storage", v: "Up to 2 TB SSD" },
    { k: "From", v: "₹49,990" },
  ],
  cta: "Pre-order",
};

export const design = {
  title: "Built to disappear.",
  body: "A 58 mm slab of bead-blasted aluminium under smoked glass. It lies flat under the TV, it never shouts, and it runs whisper-quiet.",
  dims: { w: "312", h: "58", d: "214", pad: "158" },
  facts: [
    { v: "312 × 214 × 58", k: "millimetres" },
    { v: "3.1 kg", k: "with the glass top" },
    { v: "28 dB", k: "at full load" },
    { v: "Flat or tall", k: "stand included" },
  ],
};

export const light = {
  title: "Light runs through it.",
  body: "One continuous seam of light between glass and metal. It follows your game, your music, or nothing at all.",
  modes: [
    { name: "Nova", d: "A soft ultraviolet idle glow.", tint: "#BAA4E2" },
    { name: "Pulse", d: "Breathes with the game's audio.", tint: "#F396C4" },
    { name: "Spectrum", d: "A full RGB sweep, once a minute.", tint: "#C29FFF" },
    { name: "Off", d: "Dark glass. Just the game.", tint: "#4A4752" },
  ],
};

export const pad = {
  title: "Nova Pad.",
  body: "A flat stone that fits both hands, with adaptive triggers that push back in 0.1 mm steps.",
  stops: [
    { x: 0.342, y: 0.243, t: "Touch dial", d: "360° input in one flush ring. No cross-shaped pad." },
    { x: 0.547, y: 0.404, t: "Hall-effect sticks", d: "Magnetic sensing: no drift, ever." },
    { x: 0.373, y: 0.558, t: "Seam light", d: "The same ultraviolet line as the console." },
  ],
  battery: "40 h battery",
  price: "₹6,490",
  cta: "Add a Pad",
};

export const specs = {
  title: "Fast. Then faster.",
  body: "A custom 8-core chip and up to 2 TB of Gen 5 SSD that wakes a saved game before you put the Pad down.",
  cells: [
    { v: 120, unit: "fps", k: "Frame rate at 4K" },
    { v: 8, unit: "K", k: "Native output up to 8K" },
    { v: 2, unit: "TB", k: "Gen 5 SSD, up to 2 TB" },
    { v: 0.9, unit: "s", k: "Sleep to game", dec: 1 },
    { v: 16, unit: "GB", k: "GDDR7 memory" },
  ],
};

export const games = {
  title: "Day-one library.",
  body: "Six worlds ready at launch. More every month.",
  list: [
    { id: "ruins", name: "Sunken Arches", genre: "Exploration", price: "₹2,999", img: "game-ruins" },
    { id: "city", name: "Neon Run", genre: "Street racing", price: "₹3,499", img: "game-city" },
    { id: "halcyon", name: "Halcyon Run", genre: "Hover racing", price: "₹3,999", img: "game-halcyon", film: true },
    { id: "fortress", name: "Frostkeep", genre: "Strategy", price: "₹2,499", img: "game-fortress" },
    { id: "station", name: "Last Orbit", genre: "Space sim", price: "₹3,499", img: "game-station" },
    { id: "islands", name: "Skyward Isles", genre: "Adventure", price: "₹1,999", img: "game-islands" },
  ],
  centre: 2,
};

export const editions = {
  title: "Pick your launch.",
  note: "Launch prices hold until 11·11·26. Every console ships with one Nova Pad.",
  rows: [
    { name: "Nova X", spec: "1 TB · 4K / 120", has: "1 Nova Pad · stand", was: "₹54,990", now: "₹49,990", img: "console" },
    { name: "Nova X Pro", spec: "2 TB · 8K / 120", has: "1 Nova Pad · stand · 3 months Nova Pass", was: "₹64,990", now: "₹59,990", img: "console" },
    { name: "Launch Edition", spec: "Blackout · 2 TB · 8K / 120", has: "2 Nova Pads · 3 games · numbered of 11,111", was: "₹76,990", now: "₹69,990", img: "console-blackout", launch: true },
  ],
};

export const reviews = {
  title: "Hands-on, first.",
  score: "4.9",
  count: "from 2,314 preview players",
  list: [
    { q: "The seam light synced to a race finish and the whole room went red. I laughed out loud.", n: "Aarav M.", c: "Pune" },
    { q: "Quietest box under my TV. I checked twice that it was on.", n: "Ishita R.", c: "Kochi" },
    { q: "The touch dial took ten minutes to love. Now a D-pad feels old.", n: "Kabir S.", c: "Delhi" },
    { q: "Load times are a rumour. Sleep to game before my tea was poured.", n: "Meera J.", c: "Jaipur" },
    { q: "Flat on the shelf, it looks like a piece of glass furniture.", n: "Rohan D.", c: "Bengaluru" },
    { q: "Halcyon Run at 120 fps is the smoothest thing I've played.", n: "Sana K.", c: "Hyderabad" },
    { q: "No drift after three months of hard use. Finally.", n: "Dev P.", c: "Ahmedabad" },
    { q: "My kids fight over the Pad. It's that comfortable.", n: "Anjali T.", c: "Chennai" },
    { q: "Pre-ordered the Launch Edition the minute the preview ended.", n: "Vikram N.", c: "Mumbai" },
  ],
};

export const preorder = {
  title: "Be there at launch.",
  when: "11·11·26 · 19:00 IST",
  cta: "Reserve for ₹2,000",
  note: "Free cancellation until launch day.",
  units: ["Days", "Hrs", "Min", "Sec"],
};

export const footer = {
  index: ["Design", "Light", "Nova Pad", "Games", "Editions", "Pre-order"],
  help: ["Shipping", "Warranty", "Trade-in", "Support"],
  cta: "Be first in line.",
  ticket: { event: "NOVA X LAUNCH", date: "11·11·26", time: "19:00 IST", no: "№ 0001", admit: "Admit one" },
  legal: "Concept website by Triozen Tech. Nova X is a fictional console; all names and prices are samples.",
};
