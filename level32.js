Game.register((stage, game) => {
  /* Stroop: button par likha naam nahi, WORD ka INK color chuno — 3 rounds. */

  const COLORS = ['#34d399', '#60a5fa', '#fbbf24'];
  const NAMES = ['GREEN', 'BLUE', 'YELLOW'];
  const ROUNDS = [
    { word: 0, ink: 1 },
    { word: 2, ink: 0 },
    { word: 1, ink: 2 }
  ];

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:320px;display:flex;flex-direction:column;align-items:center;gap:18px;';
  stage.appendChild(wrap);

  const counter = document.createElement('div');
  counter.style.cssText = 'font-size:10px;font-weight:700;letter-spacing:0.28em;color:var(--muted);text-transform:uppercase;';
  wrap.appendChild(counter);

  const wordEl = document.createElement('div');
  wordEl.style.cssText = 'font-family:var(--font-display);font-size:54px;font-weight:800;letter-spacing:0.04em;line-height:1.1;text-shadow:0 0 34px currentColor;transition:opacity 0.2s;';
  wrap.appendChild(wordEl);

  const opts = document.createElement('div');
  opts.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;';
  wrap.appendChild(opts);

  const feedback = document.createElement('div');
  feedback.style.cssText = 'font-size:11px;letter-spacing:0.03em;color:var(--dim);text-align:center;min-height:15px;';
  wrap.appendChild(feedback);

  let round = 0;
  let won = false;
  let busy = false;
  const buttons = [];

  const renderOpts = () => {
    buttons.forEach((b, i) => {
      b.style.opacity = '1';
      b.style.background = '';
      b.style.boxShadow = '';
      b.firstChild.style.color = COLORS[i];
    });
  };

  NAMES.forEach((name, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn-ghost';
    b.style.cssText = 'padding:14px 6px;font-size:11px;letter-spacing:0.1em;';
    const txt = document.createElement('span');
    txt.textContent = name;
    txt.style.color = COLORS[i];
    b.appendChild(txt);
    b.addEventListener('click', () => choose(i));
    opts.appendChild(b);
    buttons.push(b);
  });

  const render = () => {
    const r = ROUNDS[round];
    counter.textContent = `Round ${round + 1} of ${ROUNDS.length}`;
    wordEl.textContent = NAMES[r.word];
    wordEl.style.color = COLORS[r.ink];
    renderOpts();
  };

  const choose = (i) => {
    if (won || busy) return;
    const r = ROUNDS[round];
    if (i !== r.ink) {
      game.fail('Jo likha hai wo nahi — jo rang dikh raha hai wo chuno!');
      buttons[i].style.background = 'rgba(248,113,113,0.24)';
      setTimeout(renderOpts, 260);
      return;
    }
    round++;
    if (round >= ROUNDS.length) {
      won = true;
      counter.textContent = 'All rounds clear';
      wordEl.style.opacity = '0';
      buttons.forEach((b) => { b.disabled = true; b.style.opacity = '0.4'; });
      feedback.textContent = 'Stroop test pass!';
      game.win();
      return;
    }
    busy = true;
    buttons[i].style.background = 'rgba(52,211,153,0.26)';
    feedback.textContent = 'Sahi! Agla round...';
    setTimeout(() => {
      if (won) return;
      busy = false;
      feedback.textContent = '';
      render();
    }, 320);
  };

  render();

  return () => { won = true; };
});
