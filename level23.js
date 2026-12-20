Game.register((stage, game) => {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:20px;';

  const row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:14px;align-items:center;';

  const counter = document.createElement('button');
  counter.className = 'btn btn-blue';
  counter.textContent = '0';

  const cap = document.createElement('button');
  cap.className = 'btn btn-ghost';
  cap.textContent = 'MAX 3';

  let val = 0;
  let won = false;

  counter.onclick = () => {
    if (won) return;
    val++;
    if (val < 3) {
      counter.textContent = String(val);
    } else if (val === 3) {
      counter.textContent = '0';
      counter.className = 'btn btn-green';
    } else {
      won = true;
      game.win();
    }
  };

  cap.onclick = () => {
    if (won) return;
    val = 0;
    counter.textContent = '0';
    counter.className = 'btn btn-blue';
    game.fail('Limit hit!');
  };

  row.append(counter, cap);
  box.appendChild(row);
  stage.appendChild(box);

  return () => { won = true; };
});
