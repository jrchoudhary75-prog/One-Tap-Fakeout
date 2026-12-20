Game.register((stage, game) => {
  const boss = document.createElement('div');
  boss.className = 'boss';
  boss.innerHTML = `
    <div class="boss-hp">
      <div class="boss-hp-top"><span>The Devil</span><span id="boss-hp-text">100%</span></div>
      <div class="boss-hp-track"><div class="boss-hp-fill" id="boss-hp-fill"></div></div>
    </div>
    <svg class="devil" viewBox="0 0 200 200" role="img" aria-label="Devil">
      <defs>
        <radialGradient id="dvHead" cx="40%" cy="30%" r="80%">
          <stop offset="0" stop-color="#fca5a5"></stop>
          <stop offset="0.55" stop-color="#ef4444"></stop>
          <stop offset="1" stop-color="#991b1b"></stop>
        </radialGradient>
        <linearGradient id="dvHorn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fecaca"></stop>
          <stop offset="1" stop-color="#b91c1c"></stop>
        </linearGradient>
      </defs>
      <path d="M54 74C38 46 46 22 64 10C62 36 74 52 88 60Z" fill="url(#dvHorn)"></path>
      <path d="M146 74C162 46 154 22 136 10C138 36 126 52 112 60Z" fill="url(#dvHorn)"></path>
      <circle cx="100" cy="114" r="70" fill="url(#dvHead)"></circle>
      <path d="M60 92L92 106M140 92L108 106" stroke="#450a0a" stroke-width="7" stroke-linecap="round"></path>
      <g class="eyes">
        <ellipse cx="76" cy="116" rx="14" ry="16" fill="#fff"></ellipse>
        <ellipse cx="124" cy="116" rx="14" ry="16" fill="#fff"></ellipse>
        <circle class="pupil" cx="76" cy="118" r="6.5" fill="#1c0505"></circle>
        <circle class="pupil" cx="124" cy="118" r="6.5" fill="#1c0505"></circle>
      </g>
      <g class="eyes-x" stroke="#450a0a" stroke-width="5" stroke-linecap="round" fill="none">
        <path d="M66 106l20 20M86 106l-20 20M114 106l20 20M134 106l-20 20"></path>
      </g>
      <path d="M62 146Q100 184 138 146Q100 158 62 146Z" fill="#3b0a0a" stroke="#450a0a" stroke-width="3" stroke-linejoin="round"></path>
      <path d="M80 152l6 9 6-8M108 153l6 8 6-9" fill="#fff"></path>
    </svg>
  `;

  const devil = boss.querySelector('.devil');
  const pupils = boss.querySelectorAll('.pupil');
  const hpFill = boss.querySelector('#boss-hp-fill');
  const hpText = boss.querySelector('#boss-hp-text');

  const fight = document.createElement('button');
  fight.className = 'btn btn-red';
  fight.textContent = 'FIGHT';
  fight.onclick = () => game.fail('Boss ne block kiya!');
  boss.appendChild(fight);
  stage.appendChild(boss);

  let hp = 100;
  let over = false;
  let hitTimer = null;

  function showDamage() {
    const d = document.createElement('div');
    d.className = 'dmg';
    d.textContent = '-34';
    d.style.left = `${40 + Math.random() * 20}%`;
    boss.appendChild(d);
    setTimeout(() => d.remove(), 950);
  }

  devil.addEventListener('pointerdown', (e) => {
    look(e);
    if (over) return;
    hp = Math.max(0, hp - 34);
    hpFill.style.width = `${hp}%`;
    hpText.textContent = `${hp}%`;
    showDamage();

    devil.classList.remove('hit');
    void devil.getBoundingClientRect();
    devil.classList.add('hit');
    clearTimeout(hitTimer);
    hitTimer = setTimeout(() => devil.classList.remove('hit'), 460);

    if (hp <= 0) {
      over = true;
      devil.classList.add('dizzy');
      game.win();
    }
  });

  function look(e) {
    const r = devil.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.58;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const d = Math.hypot(dx, dy) || 1;
    const m = Math.min(6, d / 25);
    pupils.forEach((p) => {
      p.style.transform = `translate(${(dx / d) * m}px, ${(dy / d) * m}px)`;
    });
  }

  window.addEventListener('pointermove', look);
  window.addEventListener('pointerdown', look);

  return () => {
    over = true;
    clearTimeout(hitTimer);
    window.removeEventListener('pointermove', look);
    window.removeEventListener('pointerdown', look);
  };
});
