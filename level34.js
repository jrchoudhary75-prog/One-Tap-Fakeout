Game.register((stage, game) => {
  /* Pads jin order me chamakte hain, unhe ULTA dohrao. */

  const PADS = [
    { color: '#34d399', tint: 'rgba(52,211,153,0.55)', border: 'rgba(52,211,153,0.85)', text: '1' },
    { color: '#22d3ee', tint: 'rgba(34,211,238,0.55)', border: 'rgba(34,211,238,0.85)', text: '2' },
    { color: '#818cf8', tint: 'rgba(129,140,248,0.55)', border: 'rgba(129,140,248,0.85)', text: '3' },
    { color: '#fbbf24', tint: 'rgba(251,191,36,0.55)', border: 'rgba(251,191,36,0.85)', text: '4' }
  ];
  const SEQ = [0, 2, 3, 1];
  const ANSWER = SEQ.slice().reverse(); // [1, 3, 2, 0]

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:300px;display:flex;flex-direction:column;align-items:center;gap:16px;';
  stage.appendChild(wrap);

  const status = document.createElement('div');
  status.style.cssText = 'font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--cyan);min-height:15px;text-align:center;';
  status.textContent = 'Dekho...';
  wrap.appendChild(status);

  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:100%;';
  wrap.appendChild(grid);

  const dots = document.createElement('div');
  dots.style.cssText = 'display:flex;gap:7px;';
  const dotEls = [];
  for (let i = 0; i < SEQ.length; i++) {
    const d = document.createElement('div');
    d.style.cssText = 'width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,0.12);transition:background 0.15s, box-shadow 0.15s;';
    dots.appendChild(d);
    dotEls.push(d);
  }
  wrap.appendChild(dots);

  let timers = [];
  let phase = 'show'; // 'show' | 'input' | 'wait' | 'done'
  let step = 0;
  let won = false;

  const later = (fn, ms) => {
    const t = setTimeout(fn, ms);
    timers.push(t);
    return t;
  };
  const clearTimers = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  const padEls = [];
  const setOn = (i, on) => {
    const p = PADS[i];
    const el = padEls[i];
    if (on) {
      el.style.background = p.tint;
      el.style.borderColor = p.border;
      el.style.boxShadow = `0 0 40px -4px ${p.border}, inset 0 1px 0 rgba(255,255,255,0.3)`;
      el.style.transform = 'scale(1.04)';
      el.style.color = '#0b1020';
    } else {
      el.style.background = 'var(--glass-strong)';
      el.style.borderColor = 'var(--border-strong)';
      el.style.boxShadow = '0 22px 45px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)';
      el.style.transform = 'none';
      el.style.color = p.color;
    }
  };

  const renderDots = () => {
    dotEls.forEach((d, i) => {
      const on = i < step;
      d.style.background = on ? '#34d399' : 'rgba(255,255,255,0.12)';
      d.style.boxShadow = on ? '0 0 10px rgba(52,211,153,0.8)' : 'none';
    });
  };

  const showSequence = () => {
    clearTimers();
    phase = 'show';
    step = 0;
    renderDots();
    status.textContent = 'Dekho...';
    status.style.color = 'var(--cyan)';
    SEQ.forEach((padIdx, i) => {
      const at = 420 + i * 640;
      later(() => setOn(padIdx, true), at);
      later(() => setOn(padIdx, false), at + 380);
    });
    later(() => {
      phase = 'input';
      status.textContent = 'Ab ULTA dohrao';
      status.style.color = 'var(--gold)';
    }, 420 + SEQ.length * 640 + 60);
  };

  PADS.forEach((p, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = p.text;
    el.setAttribute('aria-label', `Pad ${p.text}`);
    el.style.cssText = 'aspect-ratio:1;border-radius:26px;display:grid;place-items:center;cursor:pointer;font-family:var(--font-display);font-size:38px;font-weight:800;background:var(--glass-strong);border:1px solid var(--border-strong);box-shadow:0 22px 45px -20px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08);transition:background 0.1s, border-color 0.1s, box-shadow 0.1s, transform 0.1s, color 0.1s;';
    el.style.color = p.color;
    el.addEventListener('click', () => tap(i));
    grid.appendChild(el);
    padEls.push(el);
  });

  function tap(i) {
    if (won || phase !== 'input') return;
    if (i === ANSWER[step]) {
      step++;
      renderDots();
      setOn(i, true);
      later(() => setOn(i, false), 180);
      if (step === ANSWER.length) {
        won = true;
        phase = 'done';
        status.textContent = 'Ulta dimaag!';
        status.style.color = 'var(--emerald)';
        game.win();
      }
      return;
    }
    game.fail('Sequence ULTA dohrao — ulta!');
    phase = 'wait';
    status.textContent = 'Phir se dekho...';
    status.style.color = 'var(--danger)';
    clearTimers();
    step = 0;
    renderDots();
    padEls.forEach((_, idx) => setOn(idx, false));
    later(showSequence, 650);
  }

  later(showSequence, 450);

  return () => {
    won = true;
    clearTimers();
  };
});
