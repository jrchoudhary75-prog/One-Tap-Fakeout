Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:18px;';

  const row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:14px;';

  let muteClicks = 0;
  let won = false;

  const mute = document.createElement('button');
  mute.className = 'btn btn-blue';
  mute.textContent = 'MUTE';

  const power = document.createElement('button');
  power.className = 'btn btn-red';
  power.textContent = 'POWER';

  const next = document.createElement('button');
  next.className = 'btn btn-green';
  next.textContent = 'CONTINUE';
  next.style.cssText = 'opacity:0;pointer-events:none;transition:opacity 0.25s ease;';

  mute.onclick = () => {
    if (won) return;
    muteClicks++;
    mute.textContent = muteClicks % 2 === 1 ? 'MUTED' : 'MUTE';
    if (muteClicks >= 2) {
      next.style.opacity = '1';
      next.style.pointerEvents = 'auto';
    }
  };

  power.onclick = () => {
    if (won) return;
    muteClicks = 0;
    mute.textContent = 'MUTE';
    next.style.opacity = '0';
    next.style.pointerEvents = 'none';
    game.fail('Power cut!');
  };

  next.onclick = () => {
    if (won) return;
    won = true;
    game.win();
  };

  row.append(mute, power);
  wrap.append(row, next);
  stage.appendChild(wrap);
  return () => { won = true; };
});
