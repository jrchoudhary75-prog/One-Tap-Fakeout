Game.register((stage, game) => {
  const CODE = '608'; // Display ulat (rotate 180deg) hota hai, isliye "809" dikhta hai.

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:300px;display:flex;flex-direction:column;align-items:center;gap:14px;';
  stage.appendChild(wrap);

  const card = document.createElement('div');
  card.style.cssText = 'width:100%;padding:14px 16px 12px;border-radius:18px;background:var(--glass-strong);border:1px solid var(--border-strong);box-shadow:0 22px 50px -22px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08);text-align:center;';

  const lbl = document.createElement('div');
  lbl.textContent = 'SECURITY CODE';
  lbl.style.cssText = 'font-size:9px;font-weight:700;letter-spacing:0.3em;color:var(--dim);margin-bottom:6px;';

  const codeEl = document.createElement('div');
  codeEl.textContent = CODE;
  codeEl.style.cssText = 'display:inline-block;transform:rotate(180deg);font-family:var(--font-display);font-size:40px;font-weight:800;letter-spacing:0.2em;line-height:1.15;color:var(--text);text-shadow:0 0 26px rgba(129,140,248,0.55);';

  card.append(lbl, codeEl);
  wrap.appendChild(card);

  const slots = document.createElement('div');
  slots.style.cssText = 'display:flex;gap:10px;justify-content:center;';
  const slotEls = [];
  for (let i = 0; i < 3; i++) {
    const s = document.createElement('div');
    s.textContent = '·';
    s.style.cssText = 'width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-family:var(--font-display);font-size:22px;font-weight:800;color:var(--text);background:var(--glass);border:1px solid var(--border);transition:border-color 0.15s, background 0.15s;';
    slots.appendChild(s);
    slotEls.push(s);
  }
  wrap.appendChild(slots);

  const pad = document.createElement('div');
  pad.style.cssText = 'display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;';

  let entry = '';
  let won = false;

  const renderSlots = () => {
    slotEls.forEach((s, i) => {
      const ch = entry[i];
      s.textContent = ch || '·';
      s.style.borderColor = ch ? 'rgba(52,211,153,0.55)' : 'var(--border)';
      s.style.background = ch ? 'rgba(52,211,153,0.08)' : 'var(--glass)';
    });
  };

  const press = (val) => {
    if (won) return;
    if (val === 'CLR') {
      entry = '';
      renderSlots();
      return;
    }
    if (val === 'AUTO') {
      game.fail('AUTO-FILL kaam nahi karta!');
      return;
    }
    if (entry.length >= 3) return;
    entry += val;
    renderSlots();
    if (entry.length === 3) {
      if (entry === CODE) {
        won = true;
        slotEls.forEach((s) => {
          s.style.borderColor = 'rgba(52,211,153,0.8)';
          s.style.background = 'rgba(52,211,153,0.16)';
        });
        game.win();
      } else {
        entry = '';
        renderSlots();
        game.fail('Galat code! Dhyan se dekho.');
      }
    }
  };

  const makeKey = (label, small) => {
    const b = document.createElement('button');
    b.className = 'btn btn-ghost';
    b.textContent = label;
    b.style.cssText = small
      ? 'width:72px;height:52px;padding:0;border-radius:14px;font-size:10px;letter-spacing:0.1em;display:grid;place-items:center;'
      : 'width:72px;height:52px;padding:0;border-radius:14px;font-size:17px;letter-spacing:0.04em;display:grid;place-items:center;';
    return b;
  };

  ['1', '2', '3', '4', '5', '6', '7', '8', '9'].forEach((v) => {
    const k = makeKey(v, false);
    k.addEventListener('click', () => press(v));
    pad.appendChild(k);
  });
  const clr = makeKey('CLR', true);
  clr.addEventListener('click', () => press('CLR'));
  pad.appendChild(clr);
  const zero = makeKey('0', false);
  zero.addEventListener('click', () => press('0'));
  pad.appendChild(zero);
  const auto = makeKey('AUTO', true);
  auto.addEventListener('click', () => press('AUTO'));
  pad.appendChild(auto);

  wrap.appendChild(pad);

  return () => { won = true; };
});
