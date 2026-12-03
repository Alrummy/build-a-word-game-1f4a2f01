// Creates the game, connects input, and runs the render loop.
import { mulberry32, seedFromQuery } from './random.js';
import { Game } from './game.js';
import { draw } from './render.js';
import { Input } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d', { alpha: false });
ctx.imageSmoothingEnabled = true;
const game = new Game(mulberry32(seedFromQuery()));
const render = () => draw(ctx, game);
new Input(canvas, game, render);
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(game, shot);
  render();
  requestAnimationFrame(() => {
    render();
    requestAnimationFrame(() => {
      render();
      window.__shotReady = true;
    });
  });
} else {
  let last = performance.now();
  let acc = 0;
  function loop(now) {
    acc += Math.min(.25, (now - last) / 1000);
    last = now;
    while (acc >= 1 / 60) {
      game.step(1 / 60);
      acc -= 1 / 60;
    }
    render();
    requestAnimationFrame(loop);
  }
  render();
  requestAnimationFrame(loop);
}
