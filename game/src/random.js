// Seeded random number generation and query seed parsing.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a |= 0;
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export function seedFromQuery() {
  const n = Number(new URLSearchParams(location.search).get('seed'));
  return Number.isFinite(n) ? n >>> 0 : 0xE8B3A;
}
