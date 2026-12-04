/** Original word/shape content for the v2 mini-games. */

export interface WordItem {
  word: string;
  emoji: string;
  hint: string;
}

/** Short words for Talking Letters (Letters Land). */
export const LETTER_WORDS: WordItem[] = [
  { word: "CAT", emoji: "🐱", hint: "A furry pet that says meow" },
  { word: "DOG", emoji: "🐶", hint: "A friendly pet that barks" },
  { word: "SUN", emoji: "☀️", hint: "It shines in the sky" },
  { word: "EGG", emoji: "🥚", hint: "A hen lays this" },
  { word: "BUS", emoji: "🚌", hint: "It takes kids to school" },
  { word: "PIG", emoji: "🐷", hint: "A pink farm animal" },
  { word: "BEE", emoji: "🐝", hint: "It makes honey" },
  { word: "ANT", emoji: "🐜", hint: "A tiny bug" },
  { word: "FISH", emoji: "🐟", hint: "It swims in water" },
  { word: "LION", emoji: "🦁", hint: "The king of the jungle" },
  { word: "BEAR", emoji: "🐻", hint: "A big furry animal" },
  { word: "CAKE", emoji: "🍰", hint: "Yummy birthday food" },
  { word: "BALL", emoji: "⚽", hint: "You kick and throw it" },
  { word: "STAR", emoji: "⭐", hint: "It twinkles at night" },
];

/** First words for the First Words path land (slightly longer / family words). */
export const FIRST_WORDS: WordItem[] = [
  { word: "APPLE", emoji: "🍎", hint: "A crunchy red fruit" },
  { word: "HOUSE", emoji: "🏠", hint: "We live in it" },
  { word: "HAPPY", emoji: "😊", hint: "How you feel when you smile" },
  { word: "WATER", emoji: "💧", hint: "We drink it every day" },
  { word: "BIRD", emoji: "🐦", hint: "It flies and sings" },
  { word: "BOOK", emoji: "📖", hint: "We read stories in it" },
  { word: "MOON", emoji: "🌙", hint: "It glows at night" },
  { word: "TREE", emoji: "🌳", hint: "It has leaves and branches" },
  { word: "FROG", emoji: "🐸", hint: "A green animal that hops" },
  { word: "RAIN", emoji: "🌧️", hint: "It falls from clouds" },
];

export interface ShapeItem {
  name: string;
  colorName: string;
  hex: string;
  kind: "circle" | "square" | "triangle" | "star" | "heart" | "diamond";
}

export const SHAPES: ShapeItem[] = [
  { name: "Circle", colorName: "Red", hex: "#ef4444", kind: "circle" },
  { name: "Square", colorName: "Blue", hex: "#3b82f6", kind: "square" },
  { name: "Triangle", colorName: "Green", hex: "#22c55e", kind: "triangle" },
  { name: "Star", colorName: "Yellow", hex: "#eab308", kind: "star" },
  { name: "Heart", colorName: "Pink", hex: "#ec4899", kind: "heart" },
  { name: "Diamond", colorName: "Purple", hex: "#a855f7", kind: "diamond" },
  { name: "Circle", colorName: "Orange", hex: "#f97316", kind: "circle" },
  { name: "Square", colorName: "Green", hex: "#22c55e", kind: "square" },
  { name: "Triangle", colorName: "Red", hex: "#ef4444", kind: "triangle" },
  { name: "Star", colorName: "Purple", hex: "#a855f7", kind: "star" },
];

export const COUNT_ANIMALS = ["🐶", "🐱", "🐰", "🦊", "🐻", "🐸", "🦁", "🐵", "🐷", "🦄"];

export const MEMORY_ANIMALS = ["🐶", "🐱", "🐰", "🦊", "🐻", "🐸", "🦁", "🐵", "🐷", "🦄", "🐯", "🐨"];

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickRandom<T>(arr: T[], exclude?: T): T {
  let item = arr[Math.floor(Math.random() * arr.length)];
  let guard = 0;
  while (exclude !== undefined && item === exclude && arr.length > 1 && guard++ < 10) {
    item = arr[Math.floor(Math.random() * arr.length)];
  }
  return item;
}
