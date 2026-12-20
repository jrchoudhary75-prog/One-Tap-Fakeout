Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;display:grid;place-items:center;touch-action:none;';

  const realBtn = document.createElement('button');
  realBtn.className = 'btn btn-green';
  realBtn.textContent = 'UNLOCKED';
  realBtn.onclick = () => {
    if (!won) {
      won = true;
      game.win();
    }
  };

  const cover = document.createElement('div');
  cover.className = 'btn btn-red';
  cover.textContent = 'LOCKED';
  cover.style.cssText = 'position:absolute;cursor:grab;touch-action:none;z-index:2;';

  field.append(realBtn, cover);
  stage.appendChild(field);

  let won = false;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let curX = 0;
  let curY = 0;

  cover.addEventListener('pointerdown', (e) => {
    if (won) return;
    e.preventDefault();
    cover.setPointerCapture(e.pointerId);
    dragging = true;
    startX = e.clientX - curX;
    startY = e.clientY - curY;
  });

  cover.addEventListener('pointermove', (e) => {
    if (!dragging || won) return;
    curX = e.clientX - startX;
    curY = e.clientY - startY;
    cover.style.transform = `translate(${curX}px, ${curY}px) rotate(${curX * 0.08}deg)`;
    if (Math.hypot(curX, curY) > 135) {
      cover.style.opacity = '0';
      cover.style.pointerEvents = 'none';
      dragging = false;
    }
  });

  const end = () => {
    if (!dragging) return;
    dragging = false;
    if (Math.hypot(curX, curY) < 12) {
      game.fail('Pehle cover hatao!');
    }
  };

  cover.addEventListener('pointerup', end);
  cover.addEventListener('pointercancel', end);

  return () => { won = true; };
});
