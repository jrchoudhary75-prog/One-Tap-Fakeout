Game.register((stage, game) => {
  const board = document.createElement('div');
  board.style.cssText = 'display:flex;gap:14px;flex-wrap:wrap;justify-content:center;max-width:380px;';

  const order = ['C', 'A', 'B'];
  let step = 0;
  let won = false;

  const btns = ['A', 'B', 'C'].map((label, i) => {
    const b = document.createElement('button');
    b.className = `btn ${i === 0 ? 'btn-blue' : i === 1 ? 'btn-purple' : 'btn-amber'}`;
    b.textContent = label;
    b.style.order = String(i);
    b.onclick = () => {
      if (won) return;
      if (order[step] === label) {
        step++;
        b.style.opacity = '0.45';
        if (step === order.length) {
          won = true;
          game.win();
        }
      } else {
        step = 0;
        btns.forEach((x) => { x.style.opacity = '1'; });
        game.fail('Galat sequence!');
      }
    };
    board.appendChild(b);
    return b;
  });

  stage.appendChild(board);

  const shuffle = setInterval(() => {
    if (won) return;
    const orders = ['0', '1', '2'].sort(() => Math.random() - 0.5);
    btns.forEach((b, idx) => { b.style.order = orders[idx]; });
  }, 1100);

  return () => {
    won = true;
    clearInterval(shuffle);
  };
});
