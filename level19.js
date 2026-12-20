Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;touch-action:manipulation;';
  stage.appendChild(field);

  const decoy = document.createElement('button');
  decoy.className = 'btn btn-red';
  decoy.textContent = 'SAFE';
  decoy.onclick = () => {
    if (won) return;
    hits = 0;
    pads.forEach((p) => { p.style.borderColor = 'rgba(255,255,255,0.18)'; });
    game.fail('Center trap!');
  };
  field.appendChild(decoy);

  const coords = [
    { left: '16px', top: '16px' },
    { right: '16px', top: '16px' },
    { right: '16px', bottom: '16px' },
    { left: '16px', bottom: '16px' }
  ];

  let hits = 0;
  let won = false;
  const pads = coords.map((pos) => {
    const pad = document.createElement('button');
    pad.style.cssText = `
      position:absolute;width:54px;height:54px;border-radius:16px;
      background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.18);
      cursor:pointer;
    `;
    Object.assign(pad.style, pos);
    let touched = false;
    pad.onclick = () => {
      if (won || touched) return;
      touched = true;
      hits++;
      pad.style.borderColor = '#34d399';
      if (hits === pads.length) {
        won = true;
        game.win();
      }
    };
    field.appendChild(pad);
    return pad;
  });

  return () => { won = true; };
});
