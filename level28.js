Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'width:min(350px,90vw);display:flex;flex-direction:column;gap:18px;align-items:center;';

  const track = document.createElement('div');
  track.style.cssText = 'width:100%;height:12px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;';
  const bar = document.createElement('div');
  bar.style.cssText = 'height:100%;width:100%;background:linear-gradient(90deg,#f87171,#fbbf24);transform-origin:left;';
  track.appendChild(bar);

  const cut = document.createElement('button');
  cut.className = 'btn btn-blue';
  cut.textContent = 'DEFUSE';

  let won = false;
  let pct = 100;
  const tick = setInterval(() => {
    if (won) return;
    pct -= 4;
    bar.style.width = `${Math.max(0, pct)}%`;
    if (pct <= 0) {
      clearInterval(tick);
      game.fail('Time out!');
      pct = 100;
      bar.style.width = '100%';
    }
  }, 120);

  cut.onclick = () => {
    if (won) return;
    if (pct <= 45 && pct >= 15) {
      won = true;
      clearInterval(tick);
      game.win();
    } else {
      game.fail('Galat timing!');
    }
  };

  wrap.append(track, cut);
  stage.appendChild(wrap);

  return () => {
    won = true;
    clearInterval(tick);
  };
});
