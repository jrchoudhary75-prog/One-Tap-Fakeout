Game.register((stage, game) => {
  const card = document.createElement('div');
  card.style.cssText = `
    width:min(350px,90vw);padding:22px;border-radius:22px;
    background:rgba(18,24,38,0.88);border:1px solid rgba(255,255,255,0.14);
    display:flex;flex-direction:column;gap:16px;
  `;

  const head = document.createElement('div');
  head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;';

  const title = document.createElement('span');
  title.textContent = 'CONNECTION LOST';
  title.style.cssText = 'font-weight:800;letter-spacing:0.08em;font-size:13px;color:#fca5a5;';

  const led = document.createElement('button');
  led.setAttribute('aria-label', 'Status');
  led.style.cssText = `
    width:18px;height:18px;border-radius:50%;cursor:pointer;
    background:#ef4444;border:2px solid rgba(255,255,255,0.25);
    box-shadow:0 0 12px rgba(239,68,68,0.8);transition:all 0.2s ease;
  `;

  let pulses = 0;
  let won = false;
  led.onclick = () => {
    if (won) return;
    pulses++;
    if (pulses === 1) {
      led.style.background = '#fbbf24';
      led.style.boxShadow = '0 0 12px rgba(251,191,36,0.8)';
    } else {
      won = true;
      led.style.background = '#34d399';
      led.style.boxShadow = '0 0 14px rgba(52,211,153,0.9)';
      game.win();
    }
  };

  head.append(title, led);

  const ok = document.createElement('button');
  ok.className = 'btn btn-red';
  ok.textContent = 'RECONNECT';
  ok.onclick = () => {
    if (won) return;
    pulses = 0;
    led.style.background = '#ef4444';
    led.style.boxShadow = '0 0 12px rgba(239,68,68,0.8)';
    game.fail('Signal dead hai!');
  };

  card.append(head, ok);
  stage.appendChild(card);

  return () => { won = true; };
});
