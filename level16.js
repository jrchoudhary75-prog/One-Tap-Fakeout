Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;touch-action:none;';

  const bar = document.createElement('div');
  bar.style.cssText = 'width:min(360px,88vw);height:56px;border-radius:18px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);position:relative;overflow:hidden;';

  const fill = document.createElement('div');
  fill.style.cssText = 'height:100%;width:18%;background:linear-gradient(90deg,#34d399,#22d3ee);transition:width 0.15s ease;';

  const zone = document.createElement('div');
  zone.style.cssText = 'position:absolute;top:0;right:0;width:54px;height:100%;border-left:1px dashed rgba(251,191,36,0.65);background:rgba(251,191,36,0.12);';

  bar.append(fill, zone);
  field.appendChild(bar);
  stage.appendChild(field);

  let holdTimer = null;
  let won = false;

  const update = (e) => {
    if (won) return;
    const r = bar.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (x < 0 || x > r.width || e.clientY < r.top || e.clientY > r.bottom) {
      clearTimeout(holdTimer);
      holdTimer = null;
      fill.style.width = '18%';
      return;
    }
    const pct = Math.max(8, Math.min(100, (x / r.width) * 100));
    fill.style.width = `${pct}%`;

    if (x >= r.width - 54) {
      if (!holdTimer) {
        holdTimer = setTimeout(() => {
          if (won) return;
          won = true;
          game.win();
        }, 650);
      }
    } else {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  };

  bar.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    bar.setPointerCapture(e.pointerId);
    update(e);
  });
  bar.addEventListener('pointermove', update);
  const stop = () => {
    clearTimeout(holdTimer);
    holdTimer = null;
    if (!won) fill.style.width = '18%';
  };
  bar.addEventListener('pointerup', stop);
  bar.addEventListener('pointercancel', stop);

  field.addEventListener('click', (e) => {
    if (e.target === field && !won) game.fail('Bar ke andar khelo!');
  });

  return () => {
    won = true;
    clearTimeout(holdTimer);
  };
});
