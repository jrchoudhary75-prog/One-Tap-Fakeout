Game.register((stage, game) => {
  const HOLD_MS = 1200;

  const wrap = document.createElement('div');
  wrap.className = 'l6-wrap';
  wrap.innerHTML = `
    <svg class="l6-ring" viewBox="0 0 260 260" aria-hidden="true">
      <defs>
        <linearGradient id="l6g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#34d399"></stop>
          <stop offset="1" stop-color="#22d3ee"></stop>
        </linearGradient>
      </defs>
      <circle class="l6-track" cx="130" cy="130" r="110"></circle>
      <circle class="l6-fill" cx="130" cy="130" r="110"></circle>
    </svg>
  `;

  const btn = document.createElement('button');
  btn.className = 'btn btn-green';
  btn.textContent = 'TAP';
  wrap.appendChild(btn);
  stage.appendChild(wrap);

  let holding = false;
  let done = false;
  let timer = null;

  function start() {
    if (holding || done) return;
    holding = true;
    wrap.classList.add('holding');
    timer = setTimeout(() => {
      if (!holding || done) return;
      done = true;
      holding = false;
      game.win();
    }, HOLD_MS);
  }

  function release() {
    if (!holding || done) return;
    holding = false;
    clearTimeout(timer);
    wrap.classList.remove('holding');
    game.fail('Chhod diya!');
  }

  btn.addEventListener('pointerdown', start);
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointerleave', release);
  btn.addEventListener('pointercancel', release);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());

  // keyboard support (Space / Enter)
  btn.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); }
  });
  btn.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); release(); }
  });

  return () => {
    done = true;
    clearTimeout(timer);
  };
});