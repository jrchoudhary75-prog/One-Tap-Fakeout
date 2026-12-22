Game.register((stage, game) => {
  const HOLD_MS = 650;

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:340px;display:flex;flex-direction:column;align-items:center;gap:16px;';
  stage.appendChild(wrap);

  const stepLabel = document.createElement('div');
  stepLabel.style.cssText = 'font-size:10px;font-weight:700;letter-spacing:0.28em;color:var(--muted);text-align:center;text-transform:uppercase;';
  wrap.appendChild(stepLabel);

  const track = document.createElement('div');
  track.style.cssText = 'position:relative;width:100%;height:60px;border-radius:18px;background:var(--glass-strong);border:1px solid var(--border-strong);overflow:hidden;touch-action:none;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,0.06), 0 22px 50px -24px rgba(0,0,0,0.8);transition:opacity 0.25s;';

  const fill = document.createElement('div');
  fill.style.cssText = 'position:absolute;left:0;top:0;bottom:0;width:0%;background:linear-gradient(90deg, rgba(52,211,153,0.35), rgba(34,211,238,0.35));pointer-events:none;';

  const knob = document.createElement('div');
  knob.style.cssText = 'position:absolute;top:50%;left:23px;width:46px;height:46px;margin-top:-23px;margin-left:-23px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#60a5fa,#2563eb);border:1px solid rgba(255,255,255,0.3);box-shadow:0 10px 22px -8px rgba(59,130,246,0.7), inset 0 1px 0 rgba(255,255,255,0.35);pointer-events:none;';
  knob.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';

  track.append(fill, knob);
  wrap.appendChild(track);

  const btn = document.createElement('button');
  btn.className = 'btn btn-blue';
  btn.textContent = 'HOLD TO VERIFY';
  btn.style.cssText = 'width:100%;padding:15px 16px;font-size:12px;touch-action:none;transition:opacity 0.25s, filter 0.25s, box-shadow 0.25s;';
  wrap.appendChild(btn);

  let step = 1;
  let pct = 0;
  let won = false;
  let activeId = null;
  let holdId = null;
  let holdTimer = null;
  let raf = null;

  const setPct = (p) => {
    pct = Math.max(0, Math.min(1, p));
    const pos = `calc(23px + (100% - 46px) * ${pct})`;
    fill.style.width = pos;
    knob.style.left = pos;
  };

  const blueGlow = '0 0 36px -6px rgba(96,165,250,0.85), inset 0 1px 0 rgba(255,255,255,0.38), inset 0 -3px 0 rgba(0,0,0,0.2)';

  const setStep = (n) => {
    step = n;
    stepLabel.textContent = n === 1 ? 'Step 1 of 2 · Slide' : 'Step 2 of 2 · Hold';
    const on = n === 2;
    btn.style.opacity = on ? '1' : '0.4';
    btn.style.filter = on ? 'none' : 'saturate(0.4)';
    btn.style.boxShadow = on ? blueGlow : 'inset 0 1px 0 rgba(255,255,255,0.38), inset 0 -3px 0 rgba(0,0,0,0.2)';
    track.style.opacity = n === 1 ? '1' : '0.55';
  };

  const fromEvent = (e) => {
    const r = track.getBoundingClientRect();
    return (e.clientX - r.left) / r.width;
  };

  /* ----- Step 1: slider ka end chhoona (chhodne par wapas 0) ----- */
  const snapBack = () => {
    knob.style.transition = 'left 0.2s ease';
    fill.style.transition = 'width 0.2s ease';
    setPct(0);
    setTimeout(() => {
      knob.style.transition = 'none';
      fill.style.transition = 'none';
    }, 220);
  };

  track.addEventListener('pointerdown', (e) => {
    if (won || step !== 1 || activeId !== null) return;
    e.preventDefault();
    activeId = e.pointerId;
    try { track.setPointerCapture(e.pointerId); } catch (_) {}
    knob.style.transition = 'none';
    fill.style.transition = 'none';
    setPct(fromEvent(e));
  });

  track.addEventListener('pointermove', (e) => {
    if (won || step !== 1 || activeId === null || e.pointerId !== activeId) return;
    setPct(fromEvent(e));
    if (pct >= 0.96) {
      activeId = null;
      try { track.releasePointerCapture(e.pointerId); } catch (_) {}
      knob.style.transition = 'none';
      fill.style.transition = 'none';
      setPct(1);
      setStep(2);
    }
  });

  const endSlide = (e) => {
    if (activeId === null || e.pointerId !== activeId) return;
    activeId = null;
    if (won || step !== 1) return;
    snapBack();
  };
  track.addEventListener('pointerup', endSlide);
  track.addEventListener('pointercancel', endSlide);
  track.addEventListener('lostpointercapture', endSlide);

  /* ----- Step 2: HOLD button dabaye rakhna ----- */
  let holdStart = 0;

  const frame = () => {
    if (holdId === null || won) return;
    const p = Math.min(1, (performance.now() - holdStart) / HOLD_MS);
    setPct(p);
    if (p < 1) raf = requestAnimationFrame(frame);
  };

  btn.addEventListener('pointerdown', (e) => {
    if (won || step !== 2 || holdId !== null) return;
    e.preventDefault();
    holdId = e.pointerId;
    try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    holdStart = performance.now();
    knob.style.transition = 'none';
    fill.style.transition = 'none';
    setPct(0);
    btn.style.background = 'linear-gradient(180deg,#34d399,#059669)';
    btn.style.boxShadow = '0 0 40px -6px rgba(52,211,153,0.85), inset 0 1px 0 rgba(255,255,255,0.38), inset 0 -3px 0 rgba(0,0,0,0.2)';
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
    holdTimer = setTimeout(() => {
      holdTimer = null;
      if (won) return;
      won = true;
      holdId = null;
      cancelAnimationFrame(raf);
      knob.style.transition = 'none';
      fill.style.transition = 'none';
      setPct(1);
      btn.textContent = 'VERIFIED';
      btn.style.opacity = '1';
      game.win();
    }, HOLD_MS);
  });

  const endHold = (e) => {
    if (holdId === null || (e && e.pointerId !== holdId)) return;
    if (won) return;
    holdId = null;
    clearTimeout(holdTimer);
    holdTimer = null;
    cancelAnimationFrame(raf);
    knob.style.transition = 'left 0.2s ease';
    fill.style.transition = 'width 0.2s ease';
    setPct(1);
    btn.style.background = '';
    btn.style.boxShadow = blueGlow;
    game.fail('Hold chhod diya! Button dabaye rakhna tha.');
  };
  btn.addEventListener('pointerup', endHold);
  btn.addEventListener('pointercancel', endHold);
  btn.addEventListener('lostpointercapture', endHold);

  setStep(1);
  setPct(0);

  return () => {
    won = true;
    activeId = null;
    holdId = null;
    clearTimeout(holdTimer);
    holdTimer = null;
    cancelAnimationFrame(raf);
  };
});
