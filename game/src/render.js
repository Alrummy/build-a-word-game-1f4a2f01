// Canvas drawing helpers and game screens.
import { WIDTH as W, HEIGHT as H, COLORS as C, FONTS as F, RULES } from './config.js';

const rr = (c, x, y, w, h, r, fill, stroke) => {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 2;
    c.stroke();
  }
};

function text(c, s, x, y, size, color = C.cream, font = F.body, align = 'left') {
  c.font = `${size}px ${font}`;
  c.fillStyle = color;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(s, x, y);
}

function panel(c, x, y, w, h) {
  rr(c, x, y, w, h, 18, C.panel, C.line);
}

export function draw(ctx, g) {
  const c = ctx;
  c.clearRect(0, 0, W, H);
  const bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#231315');
  bg.addColorStop(.55, C.bg);
  bg.addColorStop(1, '#100c0e');
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);
  const glow = c.createRadialGradient(620, 470, 25, 620, 470, 550);
  glow.addColorStop(0, 'rgba(201,73,27,.22)');
  glow.addColorStop(1, 'rgba(201,73,27,0)');
  c.fillStyle = glow;
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    const x = (i * 193 + 73) % W;
    const y = (i * 127 + 40) % H;
    c.fillStyle = `rgba(247,119,48,${.08 + ((i * 7) % 10) / 100})`;
    c.beginPath();
    c.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    c.fill();
  }
  if (g.state === 'title') {
    drawTitle(c);
    return;
  }
  if (g.state === 'results') {
    drawResults(c, g);
    return;
  }
  drawPlay(c, g);
  if (g.state === 'paused') {
    c.fillStyle = 'rgba(13,8,9,.78)';
    c.fillRect(0, 0, W, H);
    panel(c, 390, 245, 500, 230);
    text(c, 'THE FIRE RESTS', 640, 305, 46, C.gold, F.display, 'center');
    text(c, 'Press P or click to return', 640, 380, 22, C.cream, F.body, 'center');
  }
}

function emberMark(c, x, y) {
  c.save();
  c.translate(x, y);
  c.fillStyle = C.orange;
  c.beginPath();
  c.moveTo(0, -20);
  c.bezierCurveTo(20, -3, 12, 14, 0, 18);
  c.bezierCurveTo(-13, 12, -18, 0, 0, -20);
  c.fill();
  c.fillStyle = C.gold;
  c.beginPath();
  c.moveTo(0, -8);
  c.bezierCurveTo(8, 2, 5, 10, 0, 12);
  c.bezierCurveTo(-7, 8, -6, 1, 0, -8);
  c.fill();
  c.restore();
}

function drawTitle(c) {
  text(c, 'EMBERWORDS', 640, 120, 76, C.cream, F.display, 'center');
  text(c, 'FORGE WORDS. FEED THE FIRE.', 640, 183, 17, C.orange, F.mono, 'center');
  panel(c, 267, 232, 746, 354);
  text(c, 'HOW TO PLAY', 640, 274, 24, C.gold, F.mono, 'center');
  const lines = [
    'Forge words of 3+ letters from the rack.',
    'Longer words multiply hard: 3→×1   4→×2   5→×3   6→×5   7+→×8',
    'The golden EMBER tile triples any word that uses it.',
    'Forged tiles burn away and are replaced — your rack is always changing.',
    'Reach 600 points in 90 seconds. Chain words within 8 seconds for combos.'
  ];
  lines.forEach((s, i) => text(c, s, 640, 324 + i * 37, 18, C.cream, F.body, 'center'));
  rr(c, 420, 526, 440, 44, 12, '#4a241b', '#aa5734');
  text(c, 'A–Z type  •  click tiles  •  Enter submit  •  Esc clear  •  P pause', 640, 548, 15, C.cream, F.body, 'center');
  text(c, 'PRESS ENTER / CLICK TO START', 640, 640, 21, C.gold, F.mono, 'center');
  emberMark(c, 640, 693);
}

function drawPlay(c, g) {
  text(c, 'EMBERWORDS', 56, 42, 26, C.cream, F.display);
  text(c, 'THE FORGE', 330, 42, 13, C.orange, F.mono);
  panel(c, 54, 76, 845, 105);
  text(c, `SCORE  ${g.score}`, 78, 111, 25, C.gold, F.mono);
  text(c, `/ ${g.target}`, 245, 111, 18, C.muted, F.mono);
  const p = Math.max(0, g.timer / RULES.roundSeconds);
  rr(c, 78, 143, 610, 14, 7, '#160f12');
  rr(c, 78, 143, 610 * p, 14, 7, p < .22 ? C.red : C.orange);
  text(c, timeFmt(g.timer), 710, 151, 20, C.cream, F.mono);
  if (g.combo > 1) {
    text(c, `COMBO x${g.combo}`, 814, 115, 20, C.gold, F.mono, 'right');
    rr(c, 740, 145, 130, 8, 4, '#150e0e');
    rr(c, 740, 145, 130 * Math.max(0, g.comboTimer / RULES.comboWindow), 8, 4, C.gold);
  }
  panel(c, 928, 76, 298, 520);
  text(c, 'FORGED WORDS', 955, 112, 17, C.gold, F.mono);
  c.strokeStyle = C.line;
  c.beginPath();
  c.moveTo(954, 137);
  c.lineTo(1200, 137);
  c.stroke();
  if (!g.words.length) text(c, 'Your story starts here…', 955, 170, 16, C.muted);
  g.words.slice(0, 12).forEach((w, i) => {
    const y = 166 + i * 33;
    text(c, w.word, 955, y, 18, C.cream, F.mono);
    text(c, `+${w.points}`, 1198, y, 16, w.golden ? C.gold : C.orange, F.mono, 'right');
  });
  if (g.words.length > 12) text(c, `+ ${g.words.length - 12} more forged`, 955, 564, 14, C.muted);
  panel(c, 54, 204, 845, 280);
  text(c, 'BUILD YOUR WORD', 78, 235, 14, C.muted, F.mono);
  const letters = g.typed.map(t => t.letter).join('') || '·';
  text(c, letters, 476, 350, 72, C.cream, F.display, 'center');
  if (g.typed.some(t => t.golden)) text(c, 'GOLDEN EMBER ×3', 476, 410, 15, C.gold, F.mono, 'center');
  if (g.popup) {
    c.save();
    c.globalAlpha = Math.min(1, g.popup.time / .25);
    text(c, g.popup.text, 476, 282, 27, g.popup.golden ? C.gold : C.orange, F.mono, 'center');
    c.restore();
  }
  const used = new Set(g.usedIndices());
  const tileW = 82;
  const gap = 10;
  const start = 67;
  g.rack.tiles.forEach((tile, i) => {
    const x = start + i * (tileW + gap);
    const y = 520;
    const sel = used.has(i);
    c.save();
    if (tile.golden && !sel) {
      c.shadowColor = C.gold;
      c.shadowBlur = 18;
    }
    rr(c, x, y, tileW, 104, 14, sel ? '#47302a' : tile.golden ? '#76501d' : '#47302a', tile.golden ? C.gold : '#805344');
    c.restore();
    if (tile.golden) {
      text(c, 'EMBER', x + 41, y + 15, 10, C.gold, F.mono, 'center');
      emberMark(c, x + 68, y + 23);
    }
    text(c, tile.letter, x + 41, y + 58, 42, tile.golden ? C.gold : C.cream, F.display, 'center');
    text(c, String(tile.value), x + 67, y + 88, 14, tile.golden ? C.gold : C.muted, F.mono, 'right');
    if (sel) rr(c, x + 3, y + 3, tileW - 6, 98, 12, null, C.orange);
  });
  rr(c, 955, 622, 146, 54, 13, '#a94d25', '#ed9655');
  text(c, 'SUBMIT', 1028, 649, 19, C.cream, F.mono, 'center');
  rr(c, 1112, 622, 114, 54, 13, C.panel2, C.line);
  text(c, 'CLEAR', 1169, 649, 17, C.cream, F.mono, 'center');
  if (g.feedback) {
    const good = g.feedback.ok;
    rr(c, 54, 451, 845, 48, 12, good ? '#263522' : '#482220', good ? C.green : C.red);
    text(c, g.feedback.message, 78, 475, 19, good ? C.green : '#ff9388', F.mono);
  }
  text(c, 'Type A–Z  •  Enter forge  •  Backspace undo  •  Esc clear  •  P pause', 56, 699, 13, C.muted, F.body);
}

function timeFmt(n) {
  const s = Math.ceil(n);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function drawResults(c, g) {
  text(c, 'THE FIRE HAS SPOKEN', 640, 70, 19, C.orange, F.mono, 'center');
  text(c, g.score >= g.target ? 'FORGE MASTER' : 'ASHES & EMBERS', 640, 130, 56, g.score >= g.target ? C.gold : C.cream, F.display, 'center');
  panel(c, 310, 174, 660, 155);
  text(c, String(g.score), 460, 236, 60, C.gold, F.display, 'center');
  text(c, `/ ${g.target}  ${g.score >= g.target ? 'WIN' : 'LOSE'}`, 580, 238, 23, g.score >= g.target ? C.green : C.muted, F.mono);
  text(c, `BEST WORD  ${g.bestWord?.word || '—'}  +${g.bestWord?.points || 0}`, 640, 294, 18, C.cream, F.mono, 'center');
  text(c, `${g.words.length} WORDS FORGED  •  ${timeFmt(g.timer)} LEFT`, 640, 351, 16, C.muted, F.mono, 'center');
  panel(c, 310, 382, 660, 235);
  text(c, 'YOUR FORGE BOOK', 640, 414, 17, C.gold, F.mono, 'center');
  const cols = 3;
  g.words.slice(0, 24).forEach((w, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = 355 + col * 210;
    const y = 450 + row * 26;
    text(c, w.word, x, y, 15, C.cream, F.mono);
    text(c, `+${w.points}`, x + 155, y, 14, w.golden ? C.gold : C.orange, F.mono, 'right');
  });
  if (g.words.length > 24) text(c, `… and ${g.words.length - 24} more`, 640, 602, 14, C.muted, F.body, 'center');
  text(c, 'PRESS ENTER / CLICK TO FORGE AGAIN', 640, 667, 18, C.gold, F.mono, 'center');
}
