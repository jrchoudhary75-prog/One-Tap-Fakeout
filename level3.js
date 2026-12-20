Game.register((stage, game) => {
  let cleared = false;

  const wrap = document.createElement('div');
  wrap.className = 'l3-wrap';
  wrap.innerHTML = `
    <div class="l3-aura"></div>
    <svg class="l3-ring" viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <linearGradient id="l3g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f87171"></stop>
          <stop offset="1" stop-color="#fbbf24"></stop>
        </linearGradient>
      </defs>
      <circle class="l3-track" cx="150" cy="150" r="140"></circle>
      <circle class="l3-fill" cx="150" cy="150" r="140"></circle>
    </svg>
    <div class="l3-tag">Restricted</div>
  `;
  const fill = wrap.querySelector('.l3-fill');

  const btn = document.createElement('button');
  btn.className = 'btn btn-red';
  btn.textContent = 'DO NOT PRESS';
  wrap.appendChild(btn);
  stage.appendChild(wrap);

  // Restart the ring so it always matches the 4s timer
  function restartRing() {
    fill.classList.remove('run');
    void fill.getBoundingClientRect();
    fill.classList.add('run');
  }
  restartRing();

  let timer = setTimeout(() => {
    if (!cleared) {
      cleared = true;
      game.win();
    }
  }, 4000);

  btn.onclick = () => {
    if (cleared) return;
    game.fail();
    clearTimeout(timer);
    restartRing();
    timer = setTimeout(() => {
      if (!cleared) {
        cleared = true;
        game.win();
      }
    }, 4000);
  };

  return () => {
    cleared = true;
    clearTimeout(timer);
  };
});