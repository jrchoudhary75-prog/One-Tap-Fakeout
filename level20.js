Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;touch-action:none;';
  stage.appendChild(field);

  const btn = document.createElement('button');
  btn.className = 'btn btn-purple';
  btn.textContent = 'SURRENDER';
  btn.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);touch-action:none;';
  field.appendChild(btn);

  let dragging = false;
  let moved = false;
  let won = false;
  let offX = 0;
  let offY = 0;

  btn.addEventListener('pointerdown', (e) => {
    if (won) return;
    e.preventDefault();
    btn.setPointerCapture(e.pointerId);
    const fr = field.getBoundingClientRect();
    const r = btn.getBoundingClientRect();
    offX = e.clientX - r.left;
    offY = e.clientY - r.top;
    btn.style.transform = 'none';
    btn.style.left = `${r.left - fr.left}px`;
    btn.style.top = `${r.top - fr.top}px`;
    dragging = true;
    moved = false;
  });

  btn.addEventListener('pointermove', (e) => {
    if (!dragging || won) return;
    moved = true;
    const fr = field.getBoundingClientRect();
    const x = e.clientX - fr.left - offX;
    const y = e.clientY - fr.top - offY;
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;

    const nearEdge =
      x <= 6 ||
      y <= 6 ||
      x + btn.offsetWidth >= fr.width - 6 ||
      y + btn.offsetHeight >= fr.height - 6;

    if (nearEdge) {
      won = true;
      dragging = false;
      game.win();
    }
  });

  const end = () => {
    if (!dragging) return;
    dragging = false;
    if (!moved && !won) game.fail('Yahan nahi!');
  };
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointercancel', end);

  return () => { won = true; };
});
