Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;touch-action:none;';
  stage.appendChild(field);

  const target = document.createElement('button');
  target.className = 'btn btn-blue';
  target.textContent = 'NEXT';
  target.style.cssText = 'position:absolute;left:50%;top:32%;transform:translate(-50%,-50%);';
  target.onclick = () => game.fail('Fake tap!');

  const mirror = document.createElement('div');
  mirror.className = 'btn btn-ghost';
  mirror.textContent = 'NEXT';
  mirror.style.cssText = 'position:absolute;left:50%;top:66%;transform:translate(-50%,-50%) scaleY(-1);opacity:0.55;cursor:grab;touch-action:none;';

  field.append(target, mirror);

  let dragging = false;
  let won = false;
  let offX = 0;
  let offY = 0;

  mirror.addEventListener('pointerdown', (e) => {
    if (won) return;
    e.preventDefault();
    mirror.setPointerCapture(e.pointerId);
    const fr = field.getBoundingClientRect();
    const r = mirror.getBoundingClientRect();
    offX = e.clientX - r.left;
    offY = e.clientY - r.top;
    mirror.style.transform = 'scaleY(-1)';
    mirror.style.left = `${r.left - fr.left}px`;
    mirror.style.top = `${r.top - fr.top}px`;
    dragging = true;
  });

  mirror.addEventListener('pointermove', (e) => {
    if (!dragging || won) return;
    const fr = field.getBoundingClientRect();
    const x = Math.max(0, Math.min(fr.width - mirror.offsetWidth, e.clientX - fr.left - offX));
    const y = Math.max(0, Math.min(fr.height - mirror.offsetHeight, e.clientY - fr.top - offY));
    mirror.style.left = `${x}px`;
    mirror.style.top = `${y}px`;

    const mr = mirror.getBoundingClientRect();
    const tr = target.getBoundingClientRect();
    const dist = Math.hypot((mr.left + mr.width / 2) - (tr.left + tr.width / 2), (mr.top + mr.height / 2) - (tr.top + tr.height / 2));
    if (dist < 46) {
      won = true;
      dragging = false;
      game.win();
    }
  });

  const end = () => { dragging = false; };
  mirror.addEventListener('pointerup', end);
  mirror.addEventListener('pointercancel', end);

  return () => { won = true; };
});
