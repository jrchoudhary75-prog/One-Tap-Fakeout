Game.register((stage, game) => {
  const box = document.createElement('div');
  box.style.cssText = `
    width:min(360px,92vw);padding:24px;border-radius:22px;
    background:rgba(18,24,38,0.78);border:1px solid rgba(255,255,255,0.14);
    display:flex;flex-direction:column;gap:16px;
  `;

  const top = document.createElement('div');
  top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-weight:800;';
  const title = document.createElement('span');
  title.textContent = 'SYNCING';
  const pct = document.createElement('button');
  pct.textContent = '99%';
  pct.style.cssText = 'background:none;border:none;color:#34d399;font-size:20px;font-weight:800;cursor:pointer;padding:4px 8px;';
  top.append(title, pct);

  const track = document.createElement('div');
  track.style.cssText = 'height:10px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;';
  const fill = document.createElement('div');
  fill.style.cssText = 'height:100%;width:99%;background:linear-gradient(90deg,#34d399,#22d3ee);';
  track.appendChild(fill);

  const retry = document.createElement('button');
  retry.className = 'btn btn-ghost';
  retry.textContent = 'RETRY';
  retry.onclick = () => game.fail('Retry se kuch nahi hoga!');

  let taps = 0;
  let won = false;
  pct.onclick = () => {
    if (won) return;
    taps++;
    if (taps < 3) {
      pct.style.transform = 'scale(1.18)';
      setTimeout(() => { pct.style.transform = ''; }, 140);
    } else {
      won = true;
      pct.textContent = '100%';
      game.win();
    }
  };

  box.append(top, track, retry);
  stage.appendChild(box);
  return () => { won = true; };
});
