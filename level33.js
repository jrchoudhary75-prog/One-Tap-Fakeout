Game.register((stage, game) => {
  /* Ulte-pulte letters ko sahi order me dabao: L-O-T-U-S. */

  const WORD = 'LOTUS';
  const LETTERS = ['S', 'O', 'T', 'L', 'U'];

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:340px;display:flex;flex-direction:column;align-items:center;gap:18px;';
  stage.appendChild(wrap);

  const hint = document.createElement('div');
  hint.textContent = 'Ek phool · 5 letters';
  hint.style.cssText = 'font-size:11px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:var(--muted);';
  wrap.appendChild(hint);

  const slotsEl = document.createElement('div');
  slotsEl.style.cssText = 'display:flex;gap:8px;justify-content:center;';
  const slots = [];
  for (let i = 0; i < WORD.length; i++) {
    const s = document.createElement('div');
    s.textContent = '·';
    s.style.cssText = 'width:46px;height:52px;border-radius:13px;display:grid;place-items:center;font-family:var(--font-display);font-size:22px;font-weight:800;color:var(--text);background:var(--glass);border:1px solid var(--border);transition:border-color 0.15s, background 0.15s, transform 0.15s;';
    slotsEl.appendChild(s);
    slots.push(s);
  }
  wrap.appendChild(slotsEl);

  const tilesEl = document.createElement('div');
  tilesEl.style.cssText = 'display:flex;gap:8px;justify-content:center;';
  wrap.appendChild(tilesEl);

  const tiles = [];
  const used = LETTERS.map(() => false);
  let entry = [];
  let won = false;

  const renderSlots = () => {
    slots.forEach((s, i) => {
      s.textContent = entry[i] || '·';
      s.style.borderColor = entry[i] ? 'rgba(52,211,153,0.6)' : 'var(--border)';
      s.style.background = entry[i] ? 'rgba(52,211,153,0.1)' : 'var(--glass)';
    });
  };

  const renderTiles = () => {
    tiles.forEach((t, i) => {
      t.disabled = used[i];
      t.style.opacity = used[i] ? '0.28' : '1';
      t.style.transform = used[i] ? 'scale(0.94)' : 'none';
    });
  };

  const reset = () => {
    entry = [];
    for (let i = 0; i < used.length; i++) used[i] = false;
    renderSlots();
    renderTiles();
  };

  LETTERS.forEach((ch, i) => {
    const t = document.createElement('button');
    t.type = 'button';
    t.className = 'btn btn-ghost';
    t.textContent = ch;
    t.style.cssText = 'width:54px;height:62px;padding:0;border-radius:15px;font-family:var(--font-display);font-size:24px;font-weight:800;letter-spacing:0;display:grid;place-items:center;transition:opacity 0.15s, transform 0.15s;';
    t.addEventListener('click', () => {
      if (won || used[i]) return;
      if (ch === WORD[entry.length]) {
        used[i] = true;
        entry.push(ch);
        renderSlots();
        renderTiles();
        if (entry.length === WORD.length) {
          won = true;
          slots.forEach((s) => { s.style.borderColor = 'rgba(52,211,153,0.85)'; s.style.background = 'rgba(52,211,153,0.18)'; });
          hint.textContent = 'LOTUS';
          game.win();
        }
      } else {
        game.fail('Galat order! Phool ka naam socho.');
        reset();
      }
    });
    tilesEl.appendChild(t);
    tiles.push(t);
  });

  renderTiles();

  return () => { won = true; };
});
