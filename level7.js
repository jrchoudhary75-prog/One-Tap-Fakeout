Game.register((stage, game) => {
  // Blurred fake website behind a cookie banner. Both buttons are traps:
  // the real exit is clicking the dimmed backdrop outside the banner.
  const page = document.createElement('div');
  page.className = 'l7-page';
  page.innerHTML = `
    <div class="sk" style="height:34px"></div>
    <div class="sk" style="height:120px"></div>
    <div class="l7-row"><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>
  `;

  const scene = document.createElement('div');
  scene.className = 'l7-scene';

  const dialog = document.createElement('div');
  dialog.className = 'cookie';
  dialog.innerHTML = `
    <div class="cookie-ico">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.5A9 9 0 1111.5 3 4.5 4.5 0 0021 12.5z"></path>
        <circle cx="9" cy="10" r="0.9" fill="currentColor"></circle>
        <circle cx="14" cy="14.5" r="0.9" fill="currentColor"></circle>
        <circle cx="8.5" cy="15" r="0.9" fill="currentColor"></circle>
      </svg>
    </div>
    <h3>We value your privacy</h3>
    <p>We and our 1,284 partners use cookies to personalise content, measure ads and improve your experience.</p>
    <div class="cookie-actions"></div>
    <div class="cookie-link">Privacy policy · Partners · Terms</div>
  `;
  const actions = dialog.querySelector('.cookie-actions');

  function rattle() {
    dialog.classList.remove('shake');
    void dialog.offsetWidth;
    dialog.classList.add('shake');
  }

  const accept = document.createElement('button');
  accept.className = 'btn btn-green';
  accept.textContent = 'ACCEPT ALL';
  accept.onclick = (e) => {
    e.stopPropagation();
    rattle();
    game.fail('Itna aasaan nahi!');
  };

  const manage = document.createElement('button');
  manage.className = 'btn btn-ghost';
  manage.textContent = 'MANAGE PREFERENCES';
  manage.onclick = (e) => {
    e.stopPropagation();
    rattle();
    game.fail('Yahan bhi nahi!');
  };

  actions.appendChild(accept);
  actions.appendChild(manage);
  scene.appendChild(dialog);

  // Clicking the dim area itself (not the banner) is the way out
  scene.addEventListener('click', (e) => {
    if (e.target === scene) game.win();
  });

  stage.appendChild(page);
  stage.appendChild(scene);
});