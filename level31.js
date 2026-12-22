Game.register((stage, game) => {
  /* Write the answer in words — "12" likhne se kuch nahi hota, spelling chahiye. */
  const PHRASE = 'TWELVE';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:relative;width:100%;max-width:340px;display:flex;flex-direction:column;align-items:center;gap:16px;';
  stage.appendChild(wrap);

  const q = document.createElement('div');
  q.textContent = '10 + 2 = ?';
  q.style.cssText = 'font-family:var(--font-display);font-size:34px;font-weight:800;letter-spacing:0.02em;color:var(--text);text-shadow:0 0 28px rgba(129,140,248,0.45);';
  wrap.appendChild(q);

  const card = document.createElement('div');
  card.style.cssText = 'width:100%;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:16px;background:var(--glass-strong);border:1px solid var(--border-strong);box-shadow:0 22px 50px -24px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08);transition:border-color 0.2s, box-shadow 0.2s;';

  const answer = document.createElement('div');
  answer.textContent = 'ANSWER';
  answer.style.cssText = 'flex:1;min-width:0;font-family:var(--font-display);font-size:22px;font-weight:800;letter-spacing:0.06em;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 0.2s;';

  const back = document.createElement('button');
  back.type = 'button';
  back.setAttribute('aria-label', 'Backspace');
  back.style.cssText = 'flex:none;width:40px;height:34px;border-radius:10px;display:grid;place-items:center;cursor:pointer;color:var(--muted);background:rgba(255,255,255,0.06);border:1px solid var(--border);transition:background 0.15s, color 0.15s, transform 0.1s;';
  back.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-5 6 5 6M4 12h11a5 5 0 000-10"/><path d="M15 10l4 4M19 10l-4 4"/></svg>';

  card.append(answer, back);
  wrap.appendChild(card);

  const hint = document.createElement('div');
  hint.textContent = 'Numbers allowed nahi hain — shabd mein likho.';
  hint.style.cssText = 'font-size:11px;letter-spacing:0.03em;color:var(--dim);text-align:center;min-height:15px;';
  wrap.appendChild(hint);

  const keys = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Z', 'X', 'C', 'V', 'B', 'N', 'M'];
  const pad = document.createElement('div');
  pad.style.cssText = 'display:grid;grid-template-columns:repeat(10,1fr);gap:5px;width:100%;';

  let entry = '';
  let won = false;

  const render = () => {
    answer.textContent = entry || 'ANSWER';
    answer.style.color = entry ? '#fff' : 'var(--dim)';
  };

  const flashWrong = () => {
    card.style.borderColor = 'rgba(248,113,113,0.75)';
    card.style.boxShadow = '0 0 30px -8px rgba(248,113,113,0.7), inset 0 1px 0 rgba(255,255,255,0.08)';
    setTimeout(() => {
      card.style.borderColor = '';
      card.style.boxShadow = '';
    }, 380);
  };

  const submit = () => {
    if (won || !entry) return;
    if (entry === PHRASE) {
      won = true;
      card.style.borderColor = 'rgba(52,211,153,0.75)';
      card.style.boxShadow = '0 0 34px -8px rgba(52,211,153,0.75), inset 0 1px 0 rgba(255,255,255,0.08)';
      answer.style.color = '#a7f3d0';
      game.win();
      return;
    }
    entry = '';
    render();
    flashWrong();
    game.fail('Shabd mein likho — aur sahi spelling se!');
  };

  const press = (ch) => {
    if (won) return;
    if (ch === 'DEL') {
      entry = entry.slice(0, -1);
    } else if (ch === 'OK') {
      submit();
      return;
    } else if (entry.length < 12) {
      entry += ch;
    }
    hint.textContent = 'Numbers allowed nahi hain — shabd mein likho.';
    render();
  };

  keys.forEach((ch) => {
    const k = document.createElement('button');
    k.type = 'button';
    k.className = 'btn btn-ghost';
    k.textContent = ch;
    k.style.cssText = 'height:46px;padding:0;border-radius:11px;font-size:13px;letter-spacing:0.02em;display:grid;place-items:center;';
    k.addEventListener('click', () => press(ch));
    pad.appendChild(k);
  });

  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'btn btn-ghost';
  del.textContent = 'DEL';
  del.style.cssText = 'grid-column:span 4;height:46px;padding:0;border-radius:11px;font-size:11px;letter-spacing:0.1em;display:grid;place-items:center;';
  del.addEventListener('click', () => press('DEL'));
  pad.appendChild(del);

  const ok = document.createElement('button');
  ok.type = 'button';
  ok.className = 'btn btn-green';
  ok.textContent = 'OK';
  ok.style.cssText = 'grid-column:span 10;height:46px;padding:0;border-radius:11px;font-size:12px;letter-spacing:0.14em;display:grid;place-items:center;';
  // 26 letters = 10 + 10 + 6; DEL (span 4) row 3 complete karta hai, OK (span 10) poori row.
  ok.addEventListener('click', () => press('OK'));
  pad.appendChild(ok);

  wrap.appendChild(pad);
  back.addEventListener('click', () => press('DEL'));

  return () => { won = true; };
});
