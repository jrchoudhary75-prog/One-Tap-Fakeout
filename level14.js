Game.register((stage, game) => {
  const HOLD_MS = 1100;
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(78px,1fr));gap:14px;width:min(360px,92vw);touch-action:none;';

  const classes = ['btn-green', 'btn-blue', 'btn-purple'];
  const realIndex = 1; // Blue tile is the real one to hold
  let won = false;
  let holdTimer = null;
  let holdStart = 0;
  let activeBtn = null;

  function clearHold() {
    clearTimeout(holdTimer);
    holdTimer = null;
    if (activeBtn) {
      activeBtn.style.transform = '';
      activeBtn.style.filter = '';
      activeBtn = null;
    }
  }

  classes.forEach((cls, i) => {
    const b = document.createElement('button');
    b.className = `btn ${cls}`;
    b.textContent = 'REAL';
    b.style.cssText = 'padding:22px 10px;touch-action:none;';

    b.addEventListener('pointerdown', (e) => {
      if (won) return;
      e.preventDefault();
      if (i !== realIndex) return;

      clearHold();
      activeBtn = b;
      holdStart = performance.now();
      b.style.transform = 'scale(0.94)';
      b.style.filter = 'brightness(1.22)';

      holdTimer = setTimeout(() => {
        if (won || activeBtn !== b) return;
        won = true;
        clearHold();
        game.win();
      }, HOLD_MS);
    });

    const release = () => {
      if (won || activeBtn !== b) return;
      const heldFor = performance.now() - holdStart;
      clearHold();
      if (heldFor > 180) {
        game.fail('Thoda aur hold rakho!');
      }
    };

    b.addEventListener('pointerup', release);
    b.addEventListener('pointercancel', release);
    b.addEventListener('pointerleave', release);
    b.addEventListener('contextmenu', (e) => e.preventDefault());

    b.onclick = () => {
      if (won) return;
      if (i !== realIndex) {
        game.fail('Fake tile!');
      } else {
        game.fail('Tap nahi, hold karo!');
      }
    };

    grid.appendChild(b);
  });

  stage.appendChild(grid);

  return () => {
    won = true;
    clearHold();
  };
});
