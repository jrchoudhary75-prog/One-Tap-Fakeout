Game.register((stage, game) => {
  const SIZE = 84;
  const WIN_DIST = 48;
  const REPEL_DIST = 110;

  const KEY_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="7.5" cy="14.5" r="4.5"></circle>
      <path d="M11 11.5L21 3.5M17 7.5l3 3M14.5 9.5l2.5 2.5"></path>
    </svg>`;
  const LOCK_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="4.5" y="10.5" width="15" height="10" rx="3"></rect>
      <path d="M8 10.5V8a4 4 0 018 0v2.5"></path>
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor"></circle>
    </svg>`;

  const field = document.createElement('div');
  field.className = 'l9-field';

  const key = document.createElement('div');
  key.className = 'l9-item l9-key';
  key.innerHTML = KEY_SVG;

  const lock = document.createElement('div');
  lock.className = 'l9-item l9-lock';
  lock.innerHTML = LOCK_SVG;

  field.appendChild(key);
  field.appendChild(lock);
  stage.appendChild(field);

  const dims = () => ({ w: field.clientWidth, h: field.clientHeight });

  function clampItem(el) {
    const { w, h } = dims();
    const x = Math.max(0, Math.min(w - SIZE, el.offsetLeft));
    const y = Math.max(0, Math.min(h - SIZE, el.offsetTop));
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }

  function place(el, cx, cy) {
    const { w, h } = dims();
    const x = Math.max(0, Math.min(w - SIZE, cx - SIZE / 2));
    const y = Math.max(0, Math.min(h - SIZE, cy - SIZE / 2));
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }

  const init = dims();
  place(key, init.w * 0.22, init.h / 2);
  place(lock, init.w * 0.78, init.h / 2);

  let won = false;
  let active = null;
  let lastRepel = 0;

  const centerOf = (el) => ({ x: el.offsetLeft + SIZE / 2, y: el.offsetTop + SIZE / 2 });
  function distance() {
    const a = centerOf(key);
    const b = centerOf(lock);
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function poofAt(x, y) {
    const ring = document.createElement('div');
    ring.className = 'poof';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    field.appendChild(ring);
    setTimeout(() => ring.remove(), 700);
  }

  function teleportLock() {
    const { w, h } = dims();
    const k = centerOf(key);
    const old = centerOf(lock);
    poofAt(old.x, old.y);

    let target = null;
    for (let t = 0; t < 60; t++) {
      const x = SIZE / 2 + 8 + Math.random() * Math.max(1, w - SIZE - 16);
      const y = SIZE / 2 + 8 + Math.random() * Math.max(1, h - SIZE - 16);
      if (Math.hypot(x - k.x, y - k.y) >= 150) { target = { x, y }; break; }
    }
    if (!target) {
      target = {
        x: k.x < w / 2 ? w - SIZE / 2 - 8 : SIZE / 2 + 8,
        y: k.y < h / 2 ? h - SIZE / 2 - 8 : SIZE / 2 + 8
      };
    }
    lock.classList.add('glide');
    place(lock, target.x, target.y);
    setTimeout(() => lock.classList.remove('glide'), 550);
  }

  function check(movedKey) {
    if (won) return;
    const d = distance();
    if (d < WIN_DIST) {
      won = true;
      key.classList.add('ok');
      lock.classList.add('ok');
      game.win();
      return;
    }
    if (movedKey && d < REPEL_DIST) {
      const now = performance.now();
      if (now - lastRepel > 500) {
        lastRepel = now;
        teleportLock();
        game.fail('Taala bhaag gaya!');
      }
    }
  }

  function makeDraggable(el, isKey) {
    let offX = 0;
    let offY = 0;

    el.addEventListener('pointerdown', (e) => {
      if (won) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const r = el.getBoundingClientRect();
      offX = e.clientX - r.left;
      offY = e.clientY - r.top;
      el.classList.remove('glide');
      el.classList.add('grab');
      active = el;
    });

    el.addEventListener('pointermove', (e) => {
      if (active !== el || won) return;
      const { w, h } = dims();
      const fr = field.getBoundingClientRect();
      const x = Math.max(0, Math.min(w - SIZE, e.clientX - fr.left - offX));
      const y = Math.max(0, Math.min(h - SIZE, e.clientY - fr.top - offY));
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      check(isKey);
    });

    const release = () => {
      if (active === el) active = null;
      el.classList.remove('grab');
    };
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
  }

  const onResize = () => {
    clampItem(key);
    clampItem(lock);
  };

  makeDraggable(key, true);
  makeDraggable(lock, false);
  window.addEventListener('resize', onResize);

  return () => {
    won = true;
    window.removeEventListener('resize', onResize);
  };
});
