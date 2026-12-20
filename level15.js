Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;touch-action:none;';
  stage.appendChild(field);

  const zone = document.createElement('div');
  zone.style.cssText = `
    position:absolute;left:18px;bottom:18px;width:92px;height:92px;
    border-radius:22px;border:1px dashed rgba(52,211,153,0.45);
    background:rgba(52,211,153,0.06);
  `;
  field.appendChild(zone);

  const btn = document.createElement('button');
  btn.className = 'btn btn-green';
  btn.textContent = 'CLAIM';
  btn.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);touch-action:none;';
  field.appendChild(btn);

  let won = false;
  let dragging = false;
  let moved = false;
  let offX = 0;
  let offY = 0;

  btn.addEventListener('pointerdown', (e) => {
    if (won) return;
    e.preventDefault();
    btn.setPointerCapture(e.pointerId);
    const r = btn.getBoundingClientRect();
    offX = e.clientX - r.left;
    offY = e.clientY - r.top;
    btn.style.transform = 'none';
    btn.style.left = `${r.left - field.getBoundingClientRect().left}px`;
    btn.style.top = `${r.top - field.getBoundingClientRect().top}px`;
    dragging = true;
    moved = false;
  });

  btn.addEventListener('pointermove', (e) => {
    if (!dragging || won) return;
    moved = true;
    const fr = field.getBoundingClientRect();
    const x = Math.max(0, Math.min(fr.width - btn.offsetWidth, e.clientX - fr.left - offX));
    const y = Math.max(0, Math.min(fr.height - btn.offsetHeight, e.clientY - fr.top - offY));
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;

    const br = btn.getBoundingClientRect();
    const zr = zone.getBoundingClientRect();
    const overlap = !(br.right < zr.left || br.left > zr.right || br.bottom < zr.top || br.top > zr.bottom);
    if (overlap) {
      won = true;
      dragging = false;
      game.win();
    }
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    if (!moved && !won) game.fail('Seedha claim nahi hoga!');
  };

  btn.addEventListener('pointerup', endDrag);
  btn.addEventListener('pointercancel', endDrag);

  return () => { won = true; };
});
