Game.register((stage, game) => {
  /* Har round me ek tile baaki sabse alag hai — use pakdo. */

  const ROUNDS = [
    { size: 4, base: '8', odd: 'B' },
    { size: 5, base: 'O', odd: 'Q' },
    { size: 6, base: 'E', odd: 'F' }
  ];

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:320px;display:flex;flex-direction:column;align-items:center;gap:14px;';
  stage.appendChild(wrap);

  const counter = document.createElement('div');
  counter.style.cssText = 'font-size:10px;font-weight:700;letter-spacing:0.28em;color:var(--muted);text-transform:uppercase;';
  wrap.appendChild(counter);

  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;gap:5px;width:100%;padding:10px;border-radius:20px;background:var(--glass-strong);border:1px solid var(--border-strong);box-shadow:0 24px 55px -24px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.06);';
  wrap.appendChild(grid);

  let round = 0;
  let won = false;
  let cells = [];

  const render = () => {
    const r = ROUNDS[round];
    counter.textContent = `Round ${round + 1} of ${ROUNDS.length}`;
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${r.size}, minmax(0, 1fr))`;
    cells = [];

    const total = r.size * r.size;
    const oddIndex = Math.floor(Math.random() * total);
    const fontSize = r.size <= 4 ? '22px' : r.size === 5 ? '19px' : '16px';

    for (let i = 0; i < total; i++) {
      const c = document.createElement('button');
      c.type = 'button';
      c.textContent = i === oddIndex ? r.odd : r.base;
      c.style.cssText = `aspect-ratio:1;padding:0;border-radius:9px;display:grid;place-items:center;cursor:pointer;font-family:var(--font-display);font-size:${fontSize};font-weight:800;line-height:1;color:var(--text);background:var(--glass);border:1px solid var(--border);transition:background 0.15s, border-color 0.15s, transform 0.12s, color 0.15s;`;
      c.addEventListener('click', () => pick(c, i === oddIndex));
      grid.appendChild(c);
      cells.push(c);
    }
  };

  const pick = (cell, isOdd) => {
    if (won) return;
    if (!isOdd) {
      cell.style.background = 'rgba(248,113,113,0.26)';
      cell.style.borderColor = 'rgba(248,113,113,0.7)';
      cell.style.color = '#fecaca';
      setTimeout(() => {
        cell.style.background = '';
        cell.style.borderColor = '';
        cell.style.color = '';
      }, 280);
      game.fail('Ye to baaki sabke jaise hai!');
      return;
    }
    round++;
    if (round >= ROUNDS.length) {
      won = true;
      cells.forEach((c) => {
        c.disabled = true;
        c.style.color = '#6ee7b7';
        c.style.borderColor = 'rgba(52,211,153,0.6)';
        c.style.background = 'rgba(52,211,153,0.12)';
      });
      counter.textContent = 'All clear';
      game.win();
      return;
    }
    render();
  };

  render();

  return () => { won = true; };
});
