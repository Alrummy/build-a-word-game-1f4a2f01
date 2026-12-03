// Tile rack creation, dealing, and tile replenishment.
import { RULES, WEIGHTS, VALUES } from './config.js';

export class Rack {
  constructor(random) {
    this.random = random;
    this.tiles = [];
    this.nextId = 1;
    this.dealInitial();
  }

  draw(golden = false) {
    if (golden) return { id: this.nextId++, letter: 'E', value: VALUES.E, golden: true };
    const total = Object.values(WEIGHTS).reduce((a, b) => a + b, 0);
    let n = this.random() * total;
    let letter = 'E';
    for (const [l, w] of Object.entries(WEIGHTS)) {
      n -= w;
      if (n < 0) {
        letter = l;
        break;
      }
    }
    return { id: this.nextId++, letter, value: VALUES[letter], golden };
  }

  dealInitial() {
    this.tiles = [];
    for (let i = 0; i < RULES.rackSize; i++) this.tiles.push(this.draw(i === 0));
  }

  ensureGolden() {
    if (!this.tiles.some(t => t.golden) && this.tiles.length) (() => {
      const t = this.tiles.find(t => t.letter === 'E') || this.tiles[Math.floor(this.random() * this.tiles.length)];
      t.letter = 'E';
      t.value = VALUES.E;
      t.golden = true;
    })();
  }

  useTiles(indices) {
    const set = new Set(indices);
    this.tiles = this.tiles.filter((_, i) => !set.has(i));
    while (this.tiles.length < RULES.rackSize) this.tiles.push(this.draw());
    this.ensureGolden();
  }

  rackLetters() {
    return this.tiles.map(t => t.letter);
  }
}
