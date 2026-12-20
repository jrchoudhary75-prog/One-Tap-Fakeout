Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:26px;width:min(360px,90vw);';

  const fakeNext = document.createElement('button');
  fakeNext.className = 'btn btn-green';
  fakeNext.textContent = 'NEXT';
  fakeNext.onclick = () => game.fail('Aage kuch nahi hai!');

  const strip = document.createElement('div');
  strip.style.cssText = `
    position:relative;width:100%;height:14px;border-radius:999px;
    background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);
    overflow:hidden;cursor:pointer;
  `;

  const fill = document.createElement('div');
  fill.style.cssText = 'height:100%;width:86%;background:linear-gradient(90deg,#34d399,#22d3ee);transition:width 0.25s ease;';
  strip.appendChild(fill);

  const rewindZone = document.createElement('button');
  rewindZone.setAttribute('aria-label', 'Rewind');
  rewindZone.style.cssText = `
    position:absolute;left:0;top:0;width:22%;height:100%;
    background:transparent;border:none;cursor:pointer;
  `;

  let won = false;
  rewindZone.onclick = (e) => {
    e.stopPropagation();
    if (won) return;
    won = true;
    fill.style.width = '0%';
    game.win();
  };

  strip.onclick = () => {
    if (!won) game.fail('End pe nahi, start pe khelo!');
  };

  strip.appendChild(rewindZone);
  wrap.append(fakeNext, strip);
  stage.appendChild(wrap);

  return () => { won = true; };
});
