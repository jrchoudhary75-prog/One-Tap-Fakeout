Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:360px;display:flex;flex-direction:column;align-items:center;gap:20px;';
  stage.appendChild(wrap);

  const caption = document.createElement('div');
  caption.textContent = 'RATE YOUR EXPERIENCE';
  caption.style.cssText = 'font-size:10px;font-weight:700;letter-spacing:0.3em;color:var(--muted);text-align:center;';
  wrap.appendChild(caption);

  const row = document.createElement('div');
  row.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:4px;padding:10px 14px;border-radius:20px;background:var(--glass);border:1px solid var(--border);touch-action:none;cursor:pointer;';

  const stars = [];
  for (let i = 0; i < 5; i++) {
    const s = document.createElement('span');
    s.textContent = '★';
    s.style.cssText = 'font-size:44px;line-height:1.05;color:rgba(255,255,255,0.14);transition:color 0.12s ease, transform 0.12s ease, text-shadow 0.12s ease;';
    row.appendChild(s);
    stars.push(s);
  }
  wrap.appendChild(row);

  const counter = document.createElement('div');
  counter.textContent = '0 / 5';
  counter.style.cssText = 'font-family:var(--font-display);font-size:13px;font-weight:700;letter-spacing:0.16em;color:var(--muted);';
  wrap.appendChild(counter);

  const submit = document.createElement('button');
  submit.className = 'btn btn-green';
  submit.textContent = 'SUBMIT';
  submit.style.cssText = 'width:100%;';
  wrap.appendChild(submit);

  let won = false;
  let activeId = null;
  const visited = [false, false, false, false, false];

  const count = () => visited.reduce((n, v) => n + (v ? 1 : 0), 0);

  const paint = () => {
    visited.forEach((on, i) => {
      const s = stars[i];
      if (on) {
        s.style.color = '#fbbf24';
        s.style.textShadow = '0 0 18px rgba(251,191,36,0.55)';
        s.style.transform = 'scale(1.12)';
      } else {
        s.style.color = 'rgba(255,255,255,0.14)';
        s.style.textShadow = 'none';
        s.style.transform = 'none';
      }
    });
    counter.textContent = `${count()} / 5`;
  };

  const clear = () => {
    visited.fill(false);
    activeId = null;
    paint();
  };

  const starAt = (clientX) => {
    for (let i = 0; i < 5; i++) {
      const r = stars[i].getBoundingClientRect();
      if (clientX >= r.left - 4 && clientX <= r.right + 4) return i;
    }
    return -1;
  };

  row.addEventListener('pointerdown', (e) => {
    if (won || activeId !== null) return;
    e.preventDefault();
    activeId = e.pointerId;
    try { row.setPointerCapture(e.pointerId); } catch (_) {}
    const i = starAt(e.clientX);
    if (i >= 0) { visited[i] = true; paint(); }
  });

  row.addEventListener('pointermove', (e) => {
    if (won || activeId === null || e.pointerId !== activeId) return;
    const i = starAt(e.clientX);
    if (i >= 0 && !visited[i]) {
      visited[i] = true;
      paint();
      if (count() === 5) {
        won = true;
        activeId = null;
        game.win();
      }
    }
  });

  const end = (e) => {
    if (won || activeId === null || e.pointerId !== activeId) return;
    clear();
  };
  row.addEventListener('pointerup', end);
  row.addEventListener('pointercancel', end);
  row.addEventListener('lostpointercapture', end);

  submit.addEventListener('click', () => {
    if (won) return;
    game.fail('Pehle 5 star ek swipe me bharo!');
  });

  return () => { won = true; };
});
