Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:min(360px,92vw);display:flex;flex-direction:column;gap:22px;align-items:center;touch-action:none;';

  const fakeHud = document.createElement('div');
  fakeHud.style.cssText = `
    width:100%;padding:12px 16px;border-radius:16px;
    background:rgba(18,24,38,0.85);border:1px solid rgba(255,255,255,0.16);
    display:flex;justify-content:space-between;align-items:center;position:relative;
  `;

  const tag = document.createElement('span');
  tag.textContent = 'LVL';
  tag.style.cssText = 'font-weight:800;letter-spacing:0.16em;color:#94a3b8;';

  const num = document.createElement('button');
  num.textContent = '99';
  num.style.cssText = `
    padding:6px 14px;border-radius:10px;border:1px solid rgba(248,113,113,0.45);
    background:rgba(248,113,113,0.15);color:#fca5a5;font-weight:800;cursor:grab;touch-action:none;
  `;

  const targetSlot = document.createElement('span');
  targetSlot.textContent = '00';
  targetSlot.style.cssText = 'padding:6px 12px;border-radius:10px;border:1px dashed rgba(52,211,153,0.5);color:#6ee7b7;font-weight:800;';

  fakeHud.append(tag, targetSlot, num);

  const trapBtn = document.createElement('button');
  trapBtn.className = 'btn btn-purple';
  trapBtn.textContent = 'FINISH';
  trapBtn.onclick = () => game.fail('99 pe finish nahi hoga!');

  let won = false;
  let dragging = false;
  let offX = 0;
  let offY = 0;

  num.addEventListener('pointerdown', (e) => {
    if (won) return;
    e.preventDefault();
    num.setPointerCapture(e.pointerId);
    const hr = fakeHud.getBoundingClientRect();
    const r = num.getBoundingClientRect();
    offX = e.clientX - r.left;
    offY = e.clientY - r.top;
    num.style.position = 'absolute';
    num.style.left = `${r.left - hr.left}px`;
    num.style.top = `${r.top - hr.top}px`;
    dragging = true;
  });

  num.addEventListener('pointermove', (e) => {
    if (!dragging || won) return;
    const hr = fakeHud.getBoundingClientRect();
    const x = Math.max(0, Math.min(hr.width - num.offsetWidth, e.clientX - hr.left - offX));
    const y = Math.max(-24, Math.min(hr.height + 12, e.clientY - hr.top - offY));
    num.style.left = `${x}px`;
    num.style.top = `${y}px`;

    const nr = num.getBoundingClientRect();
    const tr = targetSlot.getBoundingClientRect();
    if (Math.hypot((nr.left + nr.width / 2) - (tr.left + tr.width / 2), (nr.top + nr.height / 2) - (tr.top + tr.height / 2)) < 38) {
      won = true;
      dragging = false;
      num.textContent = '00';
      game.win();
    }
  });

  const end = () => { dragging = false; };
  num.addEventListener('pointerup', end);
  num.addEventListener('pointercancel', end);

  wrap.append(fakeHud, trapBtn);
  stage.appendChild(wrap);

  return () => { won = true; };
});
