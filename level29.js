Game.register((stage, game) => {
  const card = document.createElement('div');
  card.style.cssText = `
    position:relative;width:min(320px,86vw);height:168px;border-radius:22px;
    background:rgba(18,24,38,0.9);border:1px solid rgba(255,255,255,0.16);
    display:grid;place-items:center;cursor:pointer;
  `;

  const label = document.createElement('span');
  label.textContent = 'LOCKED';
  label.style.cssText = 'font-weight:800;letter-spacing:0.2em;color:#94a3b8;';

  const corner = document.createElement('button');
  corner.textContent = '↗';
  corner.setAttribute('aria-label', 'Corner trigger');
  corner.style.cssText = `
    position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:10px;
    border:1px solid rgba(52,211,153,0.4);background:rgba(52,211,153,0.12);
    color:#6ee7b7;font-weight:800;cursor:pointer;
  `;

  let won = false;
  corner.onclick = (e) => {
    e.stopPropagation();
    if (won) return;
    won = true;
    game.win();
  };

  card.onclick = () => {
    if (!won) game.fail('Center lock hai!');
  };

  card.append(label, corner);
  stage.appendChild(card);

  return () => { won = true; };
});
