Game.register((stage, game) => {
  // A fake video-ad player: the amber SKIP AD is the trap, the tiny × in the corner is real
  const ad = document.createElement('div');
  ad.className = 'ad';
  ad.innerHTML = `
    <div class="ad-screen">
      <div class="ad-badge"><span class="ad-dot"></span>Ad · 0:15</div>
      <div class="ad-brand">
        <div class="ad-logo">NOVA<span>+</span></div>
        <div class="ad-tag">Stream everything. Anywhere.</div>
        <div class="ad-cta">Try free for 30 days</div>
      </div>
      <div class="ad-bar"><i></i></div>
    </div>
    <div class="ad-meta"><span>Sponsored</span><span>nova.plus</span></div>
  `;
  const screen = ad.querySelector('.ad-screen');

  const fake = document.createElement('button');
  fake.className = 'btn btn-amber ad-skip';
  fake.textContent = 'SKIP AD';

  const real = document.createElement('button');
  real.className = 'ad-close';
  real.setAttribute('aria-label', 'Close');
  real.textContent = '×';

  fake.onclick = () => game.fail();
  real.onclick = () => game.win();

  screen.appendChild(fake);
  screen.appendChild(real);
  stage.appendChild(ad);
});