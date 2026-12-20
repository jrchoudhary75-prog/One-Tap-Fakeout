Game.register((stage, game) => {
  const row = document.createElement('div');
  row.className = 'l5-panel';

  const classes = ['btn-red', 'btn-blue', 'btn-green', 'btn-purple'];
  let hiddenCount = 0;
  let won = false;
  let winTimer = null;

  classes.forEach((cls, i) => {
    const b = document.createElement('button');
    b.className = `btn ${cls}`;
    b.style.setProperty('--i', i);
    b.textContent = 'WIN';
    b.onclick = () => {
      if (won || b.dataset.done === '1') return;
      b.dataset.done = '1';
      game.fail();
      // Animate out, then hide while keeping the layout in place
      b.classList.add('vanish');
      setTimeout(() => { b.style.visibility = 'hidden'; }, 400);
      hiddenCount++;
      if (hiddenCount === classes.length) {
        won = true;
        winTimer = setTimeout(() => game.win(), 450);
      }
    };
    row.appendChild(b);
  });

  stage.appendChild(row);

  return () => {
    won = true;
    clearTimeout(winTimer);
  };
});