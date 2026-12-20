Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;touch-action:none;';
  stage.appendChild(field);

  const ceiling = document.createElement('div');
  ceiling.style.cssText = 'position:absolute;top:14px;left:50%;transform:translateX(-50%);width:150px;height:14px;border-radius:99px;background:rgba(52,211,153,0.35);border:1px solid rgba(52,211,153,0.7);';
  field.appendChild(ceiling);

  const orb = document.createElement('button');
  orb.className = 'btn btn-amber';
  orb.textContent = 'CATCH';
  orb.style.cssText = 'position:absolute;left:50%;top:65%;transform:translate(-50%,-50%);touch-action:none;';
  field.appendChild(orb);

  let dragging = false;
  let won = false;
  let offX = 0;
  let offY = 0;
  let yPos = field.clientHeight * 0.65;

  const fall = setInterval(() => {
    if (won || dragging) return;
    const maxY = Math.max(80, field.clientHeight - 70);
    yPos = yPos >= maxY - 8 ? 80 : yPos + 14;
    orb.style.top = `${yPos}px`;
  }, 90);

  orb.addEventListener('pointerdown', (e) => {
    if (won) return;
    e.preventDefault();
    orb.setPointerCapture(e.pointerId);
    const fr = field.getBoundingClientRect();
    const r = orb.getBoundingClientRect();
    offX = e.clientX - r.left;
    offY = e.clientY - r.top;
    orb.style.transform = 'none';
    orb.style.left = `${r.left - fr.left}px`;
    orb.style.top = `${r.top - fr.top}px`;
    dragging = true;
  });

  orb.addEventListener('pointermove', (e) => {
    if (!dragging || won) return;
    const fr = field.getBoundingClientRect();
    const x = Math.max(0, Math.min(fr.width - orb.offsetWidth, e.clientX - fr.left - offX));
    const y = Math.max(0, Math.min(fr.height - orb.offsetHeight, e.clientY - fr.top - offY));
    yPos = y;
    orb.style.left = `${x}px`;
    orb.style.top = `${y}px`;

    const cr = ceiling.getBoundingClientRect();
    const or = orb.getBoundingClientRect();
    if (or.top <= cr.bottom + 8 && or.right >= cr.left && or.left <= cr.right) {
      won = true;
      dragging = false;
      game.win();
    }
  });

  const release = () => {
    if (!dragging) return;
    dragging = false;
    if (!won) game.fail('Upar le jaana tha!');
  };
  orb.addEventListener('pointerup', release);
  orb.addEventListener('pointercancel', release);

  return () => {
    won = true;
    clearInterval(fall);
  };
});
