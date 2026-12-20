window.Game.register(function (stage, Game) {
  const arena = document.createElement('div');
  arena.className = 'l5-arena';
  arena.innerHTML = `
    <div class="l5-dial" id="l5-dial">
      <div class="l5-target"></div>
      <div class="l5-needle" id="l5-needle"></div>
      <div class="l5-core">
        <div class="l5-state" id="l5-state">DRIFTING</div>
        <div class="l5-hint">Align top marker</div>
      </div>
    </div>
    <div class="l5-actions">
      <button class="btn btn-red" id="l5-trap">WIN</button>
      <button class="btn btn-blue" id="l5-sync">SYNC</button>
    </div>
  `;
  stage.appendChild(arena);

  const dial = arena.querySelector('#l5-dial');
  const needle = arena.querySelector('#l5-needle');
  const stateEl = arena.querySelector('#l5-state');
  const trapBtn = arena.querySelector('#l5-trap');
  const syncBtn = arena.querySelector('#l5-sync');

  let angle = 135;
  let speed = 155; // deg/sec
  let last = performance.now();
  let rafId = null;
  let done = false;

  const TOLERANCE = 22;

  function isAligned() {
    const norm = ((angle % 360) + 360) % 360;
    const dist = Math.min(norm, 360 - norm);
    return dist <= TOLERANCE;
  }

  function tick(now) {
    if (done) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    angle = (angle + speed * dt) % 360;
    needle.style.transform = `rotate(${angle}deg)`;

    const aligned = isAligned();
    dial.classList.toggle('locked', aligned);
    stateEl.textContent = aligned ? 'LOCKED' : 'DRIFTING';

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  trapBtn.onclick = () => {
    if (done) return;
    Game.fail('WIN button fake trap tha!');
  };

  syncBtn.onclick = () => {
    if (done) return;
    if (isAligned()) {
      done = true;
      dial.classList.add('locked');
      stateEl.textContent = 'SYNCED';
      cancelAnimationFrame(rafId);
      Game.win();
    } else {
      speed = speed > 0 ? -195 : 210;
      Game.fail('Abhi align nahi hua — polarity flip!');
    }
  };

  return () => {
    done = true;
    cancelAnimationFrame(rafId);
  };
});
