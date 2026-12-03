// Prepares the game state for the four screenshot scenes.
import { VALUES } from './config.js';

const tile = (letter, golden = false, id = 1) => ({ letter, value: VALUES[letter] || 1, golden, id });
const setTyped = (g, word, indices) => {
  g.typed = word.split('').map((letter, i) => ({ letter, index: indices[i], golden: g.rack.tiles[indices[i]]?.golden || false }));
};

export function stageShot(g, shot) {
  g.reset();
  if (shot === 'howto') {
    g.state = 'title';
    return;
  }
  g.state = shot === 'results' ? 'results' : 'playing';
  if (shot === 'cover') {
    g.score = 342;
    g.timer = 47;
    g.rack.tiles = [tile('F'), tile('L'), tile('A'), tile('M'), tile('E'), tile('R'), tile('O'), tile('T'), tile('S', true)];
    setTyped(g, 'FLA', [0, 1, 2]);
    g.words = [{ word: 'EMBER', points: 84, golden: false }, { word: 'SPARK', points: 36, golden: false }, { word: 'GLOW', points: 22, golden: false }];
    g.feedback = { ok: true, word: 'SPARK', points: 36, message: 'SPARK +36!' };
    return;
  }
  if (shot === 'ember') {
    g.score = 480;
    g.timer = 63;
    g.rack.tiles = [tile('E', true), tile('M'), tile('B'), tile('E'), tile('R'), tile('A'), tile('L'), tile('O'), tile('N')];
    setTyped(g, 'EMBER', [0, 1, 2, 3, 4]);
    g.combo = 3;
    g.comboTimer = 6.4;
    g.words = [{ word: 'LAMP', points: 48 }, { word: 'FIRE', points: 62 }, { word: 'GLOW', points: 31 }];
    g.popup = { text: '+240 EMBER x3!', time: 1.8, golden: true };
    g.feedback = { ok: true, word: 'EMBER', points: 240, message: 'EMBER +240!' };
    return;
  }
  if (shot === 'results') {
    g.score = 728;
    g.timer = 0;
    g.bestWord = { word: 'LANTERN', points: 240 };
    g.words = [{ word: 'EMBER', points: 36 }, { word: 'SPARK', points: 54 }, { word: 'GLOW', points: 22 }, { word: 'FLAME', points: 96 }, { word: 'LANTERN', points: 240 }, { word: 'FORGE', points: 72 }, { word: 'QUEST', points: 88 }, { word: 'STEEL', points: 120 }];
  }
}
