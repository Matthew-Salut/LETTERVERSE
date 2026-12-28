const ART = {
  apple: "🍎", ball: "⚽", cat: "🐱", dog: "🐶", egg: "🥚", fish: "🐟",
  goat: "🐐", hat: "🎩", igloo: "🧊", jam: "🍓", kite: "🪁", lion: "🦁",
  moon: "🌙", nest: "🪺", octopus: "🐙", pig: "🐷", queen: "👑", rabbit: "🐰",
  sun: "☀️", turtle: "🐢", umbrella: "☂️", van: "🚐", web: "🕸️", fox: "🦊",
  "yo-yo": "🪀", zebra: "🦓", mango: "🥭", moon: "🌙", goat: "🐐"
};
export function pictureArt(word) {
  const key = String(word).toLowerCase();
  return ART[key] ?? "🌟";
}
