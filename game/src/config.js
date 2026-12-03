// Game dimensions, rules, tile data, colors, and fonts.
export const WIDTH = 1280;
export const HEIGHT = 720;

export const RULES = {
  rackSize: 9,
  roundSeconds: 90,
  target: 600,
  minLength: 3,
  comboWindow: 8,
  goldenMultiplier: 3,
  lengthMultipliers: {
    3: 1,
    4: 2,
    5: 3,
    6: 5,
    7: 8
  }
};

export const WEIGHTS = {
  A: 9,
  B: 2,
  C: 3,
  D: 4,
  E: 12,
  F: 2,
  G: 3,
  H: 4,
  I: 9,
  J: 1,
  K: 1,
  L: 4,
  M: 2,
  N: 6,
  O: 8,
  P: 2,
  Q: 1,
  R: 6,
  S: 6,
  T: 9,
  U: 4,
  V: 2,
  W: 2,
  X: 1,
  Y: 2,
  Z: 1
};

export const VALUES = {
  A: 1,
  B: 3,
  C: 3,
  D: 2,
  E: 1,
  F: 4,
  G: 2,
  H: 3,
  I: 1,
  J: 7,
  K: 5,
  L: 2,
  M: 3,
  N: 1,
  O: 1,
  P: 3,
  Q: 9,
  R: 1,
  S: 1,
  T: 1,
  U: 2,
  V: 4,
  W: 4,
  X: 8,
  Y: 4,
  Z: 10
};

export const COLORS = {
  bg: '#160f12',
  panel: '#26191a',
  panel2: '#332020',
  line: '#604038',
  cream: '#f6e8c9',
  muted: '#b79d7e',
  orange: '#f27832',
  gold: '#ffd26c',
  red: '#ef5a4f',
  green: '#9be08a',
  dark: '#1b1212'
};

export const FONTS = {
  display: 'Georgia, serif',
  body: 'Arial, sans-serif',
  mono: 'monospace'
};

export const LENGTH_MULTIPLIER = n => RULES.lengthMultipliers[Math.min(n, 7)] || 1;
