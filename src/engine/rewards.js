// Rewards: small per-activity rewards accumulate into big unlocks.

export const COMPANIONS = [
  { id: "cat", label: "Cat", stages: ["🐱", "😺", "😻", "🐈‍⬛"] },
  { id: "dragon", label: "Dragon", stages: ["🥚", "🦎", "🐉", "🐲"] },
  { id: "fox", label: "Fox", stages: ["🦊", "🦊", "🦊", "✨🦊✨"] },
  { id: "unicorn", label: "Magical Pony", stages: ["🐴", "🦄", "🦄", "✨🦄✨"] },
];

export const STAGE_NAMES = ["Hatchling", "Apprentice", "Hero", "Legend"];

// Evolve by concepts mastered.
export function stageFor(masteredCount) {
  if (masteredCount >= 40) return 3;
  if (masteredCount >= 18) return 2;
  if (masteredCount >= 6) return 1;
  return 0;
}

export const STICKERS = ["🌟", "🍓", "🐾", "🌈", "🎀", "🧁", "🪩", "🎤", "🐚", "🍡", "🫧", "🌸", "⚡", "🔮", "🍀", "🦋", "🍩", "🎧", "💎", "👑"];

// Shop catalogue. cost in points; "milestone" items can't be bought —
// they unlock when a unit/concept is mastered (parent picks which basis).
export const SHOP = [
  { id: "hat-bow", label: "Pink Bow", emoji: "🎀", slot: "hat", cost: 60 },
  { id: "hat-crown", label: "Crown", emoji: "👑", slot: "hat", cost: 150 },
  { id: "hat-wizard", label: "Wizard Hat", emoji: "🧙", slot: "hat", cost: 120 },
  { id: "hat-flower", label: "Flower", emoji: "🌸", slot: "hat", cost: 50 },
  { id: "acc-mic", label: "Idol Mic", emoji: "🎤", slot: "accessory", cost: 100 },
  { id: "acc-wand", label: "Star Wand", emoji: "🪄", slot: "accessory", cost: 100 },
  { id: "acc-headphones", label: "Headphones", emoji: "🎧", slot: "accessory", cost: 80 },
  { id: "acc-sword", label: "Hero Sword", emoji: "⚔️", slot: "accessory", cost: 130 },
  { id: "acc-book", label: "Spellbook", emoji: "📔", slot: "accessory", cost: 70 },
  { id: "col-pink", label: "Sakura Pink", emoji: "🌸", slot: "color", cost: 90, value: "linear-gradient(135deg,#ffd6ec,#ffb8d9)" },
  { id: "col-purple", label: "Galaxy Purple", emoji: "🔮", slot: "color", cost: 90, value: "linear-gradient(135deg,#d9c7ff,#b39dff)" },
  { id: "col-mint", label: "Mint Soda", emoji: "🍀", slot: "color", cost: 90, value: "linear-gradient(135deg,#c9ffe9,#9af0d2)" },
  { id: "col-gold", label: "Dragon Gold", emoji: "✨", slot: "color", cost: 140, value: "linear-gradient(135deg,#ffe9b3,#ffd166)" },
  // Milestone-only unlocks (big rewards):
  { id: "bg-concert", label: "Concert Stage", emoji: "🪩", slot: "background", milestone: true,
    value: "linear-gradient(160deg,#2b1b54,#7b4bce 60%,#ff8fc7)" },
  { id: "bg-forest", label: "Enchanted Forest", emoji: "🌲", slot: "background", milestone: true,
    value: "linear-gradient(160deg,#0e3b2e,#2eb886 70%,#b6ffd9)" },
  { id: "bg-clouds", label: "Sky Kingdom", emoji: "☁️", slot: "background", milestone: true,
    value: "linear-gradient(160deg,#5ab2ff,#a8d8ff 60%,#fff3d6)" },
  { id: "bg-volcano", label: "Dragon Volcano", emoji: "🌋", slot: "background", milestone: true,
    value: "linear-gradient(160deg,#3b0d0d,#c0392b 65%,#ffd166)" },
  { id: "acc-dragonwings", label: "Dragon Wings", emoji: "🐉", slot: "accessory", milestone: true },
  { id: "hat-halo", label: "Star Halo", emoji: "💫", slot: "hat", milestone: true },
  { id: "acc-lightstick", label: "Light Stick", emoji: "🪅", slot: "accessory", milestone: true },
  { id: "hat-laurel", label: "Champion Laurel", emoji: "🏆", slot: "hat", milestone: true },
];

export const MILESTONE_ITEMS = SHOP.filter((s) => s.milestone).map((s) => s.id);

export function pointsForResult({ correct, partial, type }) {
  let pts = 10; // showing up counts
  if (correct) pts += 15;
  else if (partial) pts += 8;
  if (type === "write" || type === "dictation") pts += 5; // writing is her mountain — pay it well
  return pts;
}

export function nextStickerAt(points) {
  return Math.ceil((points + 1) / 50) * 50;
}
