// Keyboard and pointer controls for the game.
import { WIDTH, HEIGHT } from './config.js';

export class Input {
  constructor(canvas, game, render) {
    this.canvas = canvas;
    this.game = game;
    this.render = render;
    this.onKey = e => this.key(e);
    this.onClick = e => this.click(e);
    window.addEventListener('keydown', this.onKey);
    canvas.addEventListener('click', this.onClick);
  }

  key(e) {
    const g = this.game;
    if (/^[a-z]$/i.test(e.key)) {
      if (g.state === 'playing') {
        e.preventDefault();
        g.addLetter(e.key);
      }
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (g.state === 'title' || g.state === 'results') g.start();
      else if (g.state === 'playing') g.submitWord();
      else if (g.state === 'paused') g.pause();
    } else if (e.key === 'Backspace' && g.state === 'playing') {
      e.preventDefault();
      g.backspace();
    } else if (e.key === 'Escape' && g.state === 'playing') g.clear();
    else if (e.key.toLowerCase() === 'p') g.pause();
  }

  click(e) {
    const r = this.canvas.getBoundingClientRect();
    const x = (e.clientX - r.left) * WIDTH / r.width;
    const y = (e.clientY - r.top) * HEIGHT / r.height;
    const g = this.game;
    if (g.state === 'title' || g.state === 'results') {
      g.start();
      return;
    }
    if (g.state === 'paused') {
      g.pause();
      return;
    }
    if (g.state !== 'playing') return;
    if (y >= 515 && y <= 620) {
      const tileW = 92;
      const gap = 12;
      const start = (WIDTH - (9 * tileW + 8 * gap)) / 2;
      const ix = Math.floor((x - start) / (tileW + gap));
      if (ix >= 0 && ix < 9 && x < start + 9 * tileW + 8 * gap) {
        g.addTile(ix);
        return;
      }
    }
    if (x >= 955 && x <= 1101 && y >= 622 && y <= 676) g.submitWord();
    if (x >= 1112 && x <= 1226 && y >= 622 && y <= 676) g.clear();
  }
}
