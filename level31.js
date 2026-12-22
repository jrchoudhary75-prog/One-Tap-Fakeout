Game.register((stage, game) => {
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:380px;height:min(300px,58vh);border-radius:22px;overflow:hidden;background:var(--glass-strong);border:1px solid var(--border-strong);box-shadow:0 30px 70px -22px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08);';

  const list = document.createElement('div');
  list.style.cssText = 'position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:16px;display:flex;flex-direction:column;gap:10px;';

  const title = document.createElement('div');
  title.textContent = 'CHOOSE AN OPTION';
  title.style.cssText = 'font-size:10px;font-weight:700;letter-spacing:0.28em;color:var(--muted);text-align:center;padding:4px 0 6px;flex:none;';
  list.appendChild(title);

  const fakeLabels = ['ACCEPT', 'DECLINE', 'SKIP', 'CONTINUE', 'LATER'];
  fakeLabels.forEach((label) => {
    const b = document.createElement('button');
    b.className = 'btn btn-ghost';
    b.textContent = label;
    b.style.cssText = 'width:100%;flex:none;padding:13px 16px;font-size:12px;';
    b.addEventListener('click', () => game.fail('Ye option fake hai!'));
    list.appendChild(b);
  });

  const spacer = document.createElement('div');
  spacer.style.cssText = 'flex:none;height:150px;';
  list.appendChild(spacer);

  const hint = document.createElement('div');
  hint.textContent = '· · ·';
  hint.style.cssText = 'flex:none;text-align:center;font-size:18px;letter-spacing:0.4em;color:var(--dim);line-height:1;';
  list.appendChild(hint);

  const real = document.createElement('button');
  real.className = 'btn btn-green';
  real.textContent = 'ENTER';
  real.style.cssText = 'width:100%;flex:none;padding:14px 16px;font-size:12px;margin-bottom:6px;';
  real.addEventListener('click', () => game.win());
  list.appendChild(real);

  wrap.appendChild(list);

  const fade = document.createElement('div');
  fade.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:46px;pointer-events:none;background:linear-gradient(180deg, rgba(11,15,25,0), rgba(11,15,25,0.9));';
  wrap.appendChild(fade);

  stage.appendChild(wrap);

  return () => {};
});
