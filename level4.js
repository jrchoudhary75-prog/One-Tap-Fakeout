Game.register((stage, game) => {
  const vault = document.createElement('div');
  vault.className = 'vault';
  vault.innerHTML = `
    <div class="lock-badge">
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path class="shackle" d="M12 16V11a6 6 0 0 1 12 0v5" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path>
        <rect x="7" y="16" width="22" height="15" rx="4" fill="currentColor"></rect>
        <circle cx="18" cy="22.5" r="2.2" fill="#0b1220"></circle>
        <rect x="17" y="23" width="2" height="4.5" rx="1" fill="#0b1220"></rect>
      </svg>
    </div>
  `;
  const badge = vault.querySelector('.lock-badge');

  const btn = document.createElement('button');
  btn.className = 'btn btn-blue';
  btn.textContent = 'LOCKED';
  vault.appendChild(btn);
  stage.appendChild(vault);

  let count = 0;
  btn.onclick = () => {
    count++;
    if (count < 2) {
      btn.textContent = 'STILL LOCKED';
      badge.classList.remove('rattle');
      void badge.offsetWidth;
      badge.classList.add('rattle');
      game.fail();
    } else {
      badge.classList.add('open');
      btn.className = 'btn btn-green';
      btn.textContent = 'UNLOCKED';
      game.win();
    }
  };
});