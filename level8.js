Game.register((stage, game) => {
  const root = document.createElement('div');
  root.className = 'l8-root';
  stage.appendChild(root);

  let W = Math.max(stage.clientWidth, 280);
  let H = Math.max(stage.clientHeight, 280);
  let lightX = W / 2;
  let lightY = H / 2;
  let won = false;

  function applyLight(x, y) {
    lightX = x;
    lightY = y;
    root.style.setProperty('--x', `${lightX}px`);
    root.style.setProperty('--y', `${lightY}px`);
  }

  applyLight(lightX, lightY);

  function getRadius() {
    const val = parseFloat(getComputedStyle(root).getPropertyValue('--r'));
    return Number.isFinite(val) && val > 0 ? val : 140;
  }

  function isLit(el, extraPadding = 18) {
    const rr = root.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    const cx = er.left - rr.left + er.width / 2;
    const cy = er.top - rr.top + er.height / 2;
    return Math.hypot(cx - lightX, cy - lightY) <= getRadius() + extraPadding;
  }

  const taken = [];
  function pickSpot() {
    for (let t = 0; t < 80; t++) {
      const x = 64 + Math.random() * Math.max(1, W - 128);
      const y = 64 + Math.random() * Math.max(1, H - 128);
      if (Math.hypot(x - W / 2, y - H / 2) < 110) continue;
      if (taken.every((p) => Math.hypot(p.x - x, p.y - y) > 120)) {
        taken.push({ x, y });
        return { x, y };
      }
    }
    const p = {
      x: 64 + Math.random() * Math.max(1, W - 128),
      y: 64 + Math.random() * Math.max(1, H - 128)
    };
    taken.push(p);
    return p;
  }

  const holders = [];
  function addItem(el) {
    const spot = pickSpot();
    const holder = document.createElement('div');
    holder.className = 'l8-item';
    holder.style.left = `${spot.x}px`;
    holder.style.top = `${spot.y}px`;
    holder.appendChild(el);
    root.appendChild(holder);
    holders.push({ holder, spot });
  }

  const exit = document.createElement('button');
  exit.className = 'btn btn-green';
  exit.textContent = 'EXIT';
  exit.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    const r = root.getBoundingClientRect();
    applyLight(e.clientX - r.left, e.clientY - r.top);
  });
  exit.onclick = () => {
    if (won || !isLit(exit)) return;
    won = true;
    game.win();
  };
  addItem(exit);

  for (let i = 0; i < 2; i++) {
    const trap = document.createElement('button');
    trap.className = 'l8-trap';
    trap.textContent = '!';
    trap.setAttribute('aria-label', 'Trap');
    trap.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const r = root.getBoundingClientRect();
      applyLight(e.clientX - r.left, e.clientY - r.top);
    });
    trap.onclick = () => {
      if (won || !isLit(trap)) return;
      game.fail('Trap!');
    };
    addItem(trap);
  }

  root.insertAdjacentHTML('beforeend', '<div class="l8-dark"></div><div class="l8-ring"></div>');

  function setFromClient(clientX, clientY) {
    const r = root.getBoundingClientRect();
    applyLight(clientX - r.left, clientY - r.top);
  }

  const onPointer = (e) => setFromClient(e.clientX, e.clientY);
  const onTouch = (e) => {
    if (!e.touches || !e.touches.length) return;
    e.preventDefault();
    const t = e.touches[0];
    setFromClient(t.clientX, t.clientY);
  };

  const onResize = () => {
    const prevW = W;
    const prevH = H;
    W = Math.max(stage.clientWidth, 280);
    H = Math.max(stage.clientHeight, 280);
    holders.forEach(({ holder, spot }) => {
      spot.x = Math.min(Math.max(56, (spot.x / prevW) * W), W - 56);
      spot.y = Math.min(Math.max(56, (spot.y / prevH) * H), H - 56);
      holder.style.left = `${spot.x}px`;
      holder.style.top = `${spot.y}px`;
    });
    applyLight(Math.min(Math.max(0, lightX), W), Math.min(Math.max(0, lightY), H));
  };

  root.addEventListener('pointermove', onPointer);
  root.addEventListener('pointerdown', onPointer);
  root.addEventListener('touchstart', onTouch, { passive: false });
  root.addEventListener('touchmove', onTouch, { passive: false });
  window.addEventListener('resize', onResize);

  return () => {
    won = true;
    root.removeEventListener('pointermove', onPointer);
    root.removeEventListener('pointerdown', onPointer);
    root.removeEventListener('touchstart', onTouch);
    root.removeEventListener('touchmove', onTouch);
    window.removeEventListener('resize', onResize);
  };
});
