Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;display:grid;place-items:center;touch-action:none;';

  const ghost = document.createElement('button');
  ghost.className = 'btn btn-green';
  ghost.textContent = 'EXIT';
  ghost.style.cssText = 'opacity:0.04;transition:opacity 0.25s ease;';

  const trap = document.createElement('button');
  trap.className = 'btn btn-red';
  trap.textContent = 'TAP HERE';
  trap.style.cssText = 'position:absolute;bottom:16%;';
  trap.onclick = () => game.fail('Loud trap!');

  let won = false;
  const reveal = (e) => {
    if (won) return;
    const r = ghost.getBoundingClientRect();
    const near = Math.hypot((e.clientX - (r.left + r.width / 2)), (e.clientY - (r.top + r.height / 2))) < 95;
    ghost.style.opacity = near ? '1' : '0.04';
  };

  ghost.onclick = () => {
    if (won) return;
    won = true;
    game.win();
  };

  field.addEventListener('pointermove', reveal);
  field.addEventListener('pointerdown', reveal);
  field.append(ghost, trap);
  stage.appendChild(field);

  return () => {
    won = true;
    field.removeEventListener('pointermove', reveal);
    field.removeEventListener('pointerdown', reveal);
  };
});
