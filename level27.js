Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:18px;';

  const badge = document.createElement('div');
  badge.textContent = 'NO';
  badge.style.cssText = 'font-family:var(--font-display);font-size:34px;font-weight:800;letter-spacing:0.18em;color:#fbbf24;';

  const row = document.createElement('div');
  row.style.cssText = 'display:flex;gap:14px;';

  const yes = document.createElement('button');
  yes.className = 'btn btn-green';
  yes.textContent = 'YES';
  yes.onclick = () => game.fail('Ulta socho!');

  const no = document.createElement('button');
  no.className = 'btn btn-ghost';
  no.textContent = 'NO';
  no.onclick = () => game.win();

  row.append(yes, no);
  wrap.append(badge, row);
  stage.appendChild(wrap);
});
