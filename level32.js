Game.register((stage, game) => {
  const field = document.createElement('div');
  field.style.cssText = 'position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:clamp(10px,3vw,22px);touch-action:none;';
  stage.appendChild(field);

  const makePad = (label) => {
    const p = document.createElement('div');
    p.textContent = label;
    p.style.cssText = 'width:96px;height:96px;border-radius:26px;flex:none;display:grid;place-items:center;cursor:pointer;font-family:var(--font-display);font-size:11px;font-weight:800;letter-spacing:0.2em;color:var(--muted);background:var(--glass-strong);border:1px solid var(--border-strong);box-shadow:0 22px 45px -18px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08);transition:color 0.18s, background 0.18s, border-color 0.18s, box-shadow 0.18s, transform 0.18s;touch-action:none;';
    return p;
  };
  const padA = makePad('PAD A');
  const padB = makePad('PAD B');

  const link = document.createElement('div');
  link.style.cssText = 'width:clamp(28px,8vw,50px);height:5px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;flex:none;';
  const linkFill = document.createElement('div');
  linkFill.style.cssText = 'width:100%;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--emerald),var(--cyan));box-shadow:0 0 12px rgba(52,211,153,0.7);transform:scaleX(0);transform-origin:left;transition:transform 0.15s ease;';
  link.appendChild(linkFill);

  field.append(padA, link, padB);

  const HOLD_MS = 800;
  let won = false;
  let activeId = null;
  let startPad = null;
  let otherLit = false;
  let holdTimer = null;

  const setLit = (pad, on) => {
    if (on) {
      pad.style.color = '#6ee7b7';
      pad.style.background = 'rgba(52,211,153,0.18)';
      pad.style.borderColor = 'rgba(52,211,153,0.75)';
      pad.style.boxShadow = '0 0 36px -4px rgba(52,211,153,0.6), inset 0 1px 0 rgba(255,255,255,0.12)';
      pad.style.transform = 'scale(0.96)';
    } else {
      pad.style.color = 'var(--muted)';
      pad.style.background = 'var(--glass-strong)';
      pad.style.borderColor = 'var(--border-strong)';
      pad.style.boxShadow = '0 22px 45px -18px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)';
      pad.style.transform = 'none';
    }
  };

  const resetLink = () => {
    clearTimeout(holdTimer);
    holdTimer = null;
    linkFill.style.transition = 'transform 0.15s ease';
    linkFill.style.transform = 'scaleX(0)';
  };

  const overPad = (pad, clientX, clientY) => {
    const r = pad.getBoundingClientRect();
    const m = 10;
    return clientX >= r.left - m && clientX <= r.right + m && clientY >= r.top - m && clientY <= r.bottom + m;
  };

  const setBoth = (on) => {
    if (on === otherLit) return;
    otherLit = on;
    const other = startPad === padA ? padB : padA;
    setLit(other, on);
    if (!on) {
      resetLink();
      return;
    }
    linkFill.style.transition = `transform ${HOLD_MS}ms linear`;
    linkFill.style.transform = 'scaleX(1)';
    holdTimer = setTimeout(() => {
      holdTimer = null;
      if (won) return;
      won = true;
      activeId = null;
      setLit(padA, true);
      setLit(padB, true);
      game.win();
    }, HOLD_MS);
  };

  const reset = () => {
    resetLink();
    setLit(padA, false);
    setLit(padB, false);
    otherLit = false;
    startPad = null;
    activeId = null;
  };

  field.addEventListener('pointerdown', (e) => {
    if (won || activeId !== null) return;
    const pad = e.target === padA ? padA : e.target === padB ? padB : null;
    if (!pad) return;
    e.preventDefault();
    activeId = e.pointerId;
    startPad = pad;
    try { field.setPointerCapture(e.pointerId); } catch (_) {}
    setLit(pad, true);
  });

  field.addEventListener('pointermove', (e) => {
    if (won || activeId === null || e.pointerId !== activeId) return;
    const other = startPad === padA ? padB : padA;
    setBoth(overPad(other, e.clientX, e.clientY));
  });

  const end = (e) => {
    if (won || activeId === null || e.pointerId !== activeId) return;
    reset();
    game.fail('Ek ungli se slide karke dono pad on rakho!');
  };
  field.addEventListener('pointerup', end);
  field.addEventListener('pointercancel', end);
  field.addEventListener('lostpointercapture', end);

  return () => {
    won = true;
    clearTimeout(holdTimer);
    holdTimer = null;
  };
});
