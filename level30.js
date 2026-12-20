Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:20px;';

  const loud = document.createElement('button');
  loud.className = 'btn btn-purple';
  loud.textContent = 'FINAL EXIT';
  loud.onclick = () => game.fail('Shोर mein trap hai!');

  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Silent exit');
  dot.style.cssText = `
    width:14px;height:14px;border-radius:50%;border:none;cursor:pointer;
    background:rgba(255,255,255,0.22);box-shadow:0 0 0 6px rgba(255,255,255,0.03);
  `;
  let won = false;
  dot.onclick = () => {
    if (won) return;
    won = true;
    game.win();
  };

  wrap.append(loud, dot);
  stage.appendChild(wrap);

  return () => { won = true; };
});
