Game.register((stage, game) => {
  let dodges = 0;
  const btn = document.createElement('button');
  btn.className = 'btn btn-green l1-btn';
  btn.textContent = 'NEXT';
  stage.appendChild(btn);

  function clampPosition(x, y) {
    const pad = 24;
    const maxX = Math.max(pad, stage.clientWidth - btn.offsetWidth - pad);
    const maxY = Math.max(pad, stage.clientHeight - btn.offsetHeight - pad);
    return {
      x: Math.min(Math.max(pad, x), maxX),
      y: Math.min(Math.max(pad, y), maxY)
    };
  }

  function centerBtn() {
    const x = (stage.clientWidth - btn.offsetWidth) / 2;
    const y = (stage.clientHeight - btn.offsetHeight) / 2;
    const pos = clampPosition(x, y);
    btn.style.transition = 'none';
    btn.style.left = `${pos.x}px`;
    btn.style.top = `${pos.y}px`;
    void btn.offsetWidth;
    btn.style.transition = '';
  }

  centerBtn();

  function poof() {
    const ring = document.createElement('div');
    ring.className = 'poof';
    ring.style.left = `${btn.offsetLeft + btn.offsetWidth / 2}px`;
    ring.style.top = `${btn.offsetTop + btn.offsetHeight / 2}px`;
    stage.appendChild(ring);
    setTimeout(() => ring.remove(), 700);
  }

  function moveBtn() {
    poof();
    const pad = 28;
    const maxX = Math.max(0, stage.clientWidth - btn.offsetWidth - pad * 2);
    const maxY = Math.max(0, stage.clientHeight - btn.offsetHeight - pad * 2);
    const pos = clampPosition(pad + Math.random() * maxX, pad + Math.random() * maxY);
    btn.style.left = `${pos.x}px`;
    btn.style.top = `${pos.y}px`;
  }

  const onEnter = (e) => {
    if (e.pointerType === 'mouse' && dodges < 4) {
      dodges++;
      moveBtn();
    }
  };

  const onResize = () => {
    const pos = clampPosition(btn.offsetLeft, btn.offsetTop);
    btn.style.left = `${pos.x}px`;
    btn.style.top = `${pos.y}px`;
  };

  btn.addEventListener('pointerenter', onEnter);
  window.addEventListener('resize', onResize);

  btn.onclick = () => {
    if (dodges < 4) {
      dodges++;
      moveBtn();
      game.fail();
    } else {
      game.win();
    }
  };

  return () => {
    btn.removeEventListener('pointerenter', onEnter);
    window.removeEventListener('resize', onResize);
  };
});
