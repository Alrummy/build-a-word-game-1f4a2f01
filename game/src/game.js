// Game state, word entry, scoring, and round progression.
import { RULES } from './config.js';
import { Rack } from './rack.js';
import { isWord, scoreWord } from './words.js';

export class Game {
  constructor(random) {
    this.random = random;
    this.state = 'title';
    this.reset();
  }

  reset() {
    this.score = 0;
    this.timer = RULES.roundSeconds;
    this.target = RULES.target;
    this.rack = new Rack(this.random);
    this.typed = [];
    this.combo = 0;
    this.comboTimer = 0;
    this.words = [];
    this.bestWord = null;
    this.feedback = null;
    this.popup = null;
    this.elapsed = 0;
  }

  start() {
    this.reset();
    this.state = 'playing';
  }

  pause() {
    if (this.state === 'playing') this.state = 'paused';
    else if (this.state === 'paused') this.state = 'playing';
  }

  clear() {
    this.typed = [];
  }

  usedIndices() {
    return this.typed.map(t => t.index);
  }

  addTile(index) {
    if (this.state !== 'playing' || index < 0 || index >= this.rack.tiles.length || this.usedIndices().includes(index)) return false;
    const tile = this.rack.tiles[index];
    this.typed.push({ index, letter: tile.letter, golden: tile.golden });
    this.feedback = null;
    return true;
  }

  addLetter(letter) {
    letter = letter.toUpperCase();
    const used = new Set(this.usedIndices());
    const index = this.rack.tiles.findIndex((t, i) => t.letter === letter && !used.has(i));
    return index < 0 ? false : this.addTile(index);
  }

  backspace() {
    this.typed.pop();
  }

  submitWord() {
    if (this.state !== 'playing') return false;
    const word = this.typed.map(t => t.letter).join('');
    if (word.length < RULES.minLength) {
      this.feedback = { ok: false, word, message: 'Need 3+ letters' };
      this.typed = [];
      return false;
    }
    if (!isWord(word)) {
      this.feedback = { ok: false, word, message: 'Not in the forge book' };
      this.typed = [];
      return false;
    }
    const combo = this.comboTimer > 0 ? Math.min(5, this.combo + 1) : 1;
    this.combo = combo;
    this.comboTimer = RULES.comboWindow;
    const golden = this.typed.some(t => t.golden);
    const result = scoreWord(word, golden, combo);
    const indices = this.usedIndices();
    this.score += result;
    const entry = { word, points: result, golden, combo };
    this.words.unshift(entry);
    if (!this.bestWord || result > this.bestWord.points) this.bestWord = entry;
    this.rack.useTiles(indices);
    this.typed = [];
    this.feedback = { ok: true, word, points: result, message: `${word} +${result}!` };
    this.popup = { text: `+${result} ${word}${golden ? ' x3!' : ''}`, time: 1.8, golden };
    if (this.score >= this.target) this.state = 'results';
    return true;
  }

  step(dt) {
    if (this.state !== 'playing') return;
    this.elapsed += dt;
    this.timer = Math.max(0, this.timer - dt);
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer === 0) this.combo = 0;
    }
    if (this.popup) {
      this.popup.time -= dt;
      if (this.popup.time <= 0) this.popup = null;
    }
    if (this.timer <= 0) this.state = 'results';
  }
}
