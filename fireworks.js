// Quiet fireworks behind the hero. Skipped when the visitor asks for less motion.
(function () {
  const canvas = document.getElementById('sky');
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  const colours = ['#ffc94a', '#5cf2a8', '#3fd8ff', '#ff4081', '#ff7a2e', '#b9a6ff'];
  let w = 0, h = 0, dpr = 1, sparks = [], rockets = [], stars = [], next = 0;

  function resize() {
    const nd = Math.min(window.devicePixelRatio || 1, 2);
    // Phones fire resize when the address bar slides away on scroll. Resizing
    // the canvas clears it, so only do it when its size really changed.
    if (canvas.clientWidth === w && canvas.clientHeight === h && nd === dpr && canvas.width) return;
    dpr = nd;
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round(w * h / 9000) }, () => ({
      x: Math.random() * w, y: Math.random() * h * 0.8, r: Math.random() * 1.2 + 0.2, t: Math.random() * 6,
    }));
  }

  function launch() {
    rockets.push({
      x: w * (0.1 + Math.random() * 0.8), y: h + 10,
      vy: -(h * 0.011 + Math.random() * 3), top: h * (0.12 + Math.random() * 0.35),
      c: colours[(Math.random() * colours.length) | 0],
    });
  }

  function burst(r) {
    const n = 46 + ((Math.random() * 30) | 0);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, s = 1.4 + Math.random() * 2.4;
      sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, c: r.c });
    }
  }

  let last = performance.now(), visible = true, running = false;
  function frame(now) {
    if (!visible || document.hidden) { running = false; return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    ctx.fillStyle = 'rgba(6, 9, 20, 0.24)';
    ctx.fillRect(0, 0, w, h);
    for (const s of stars) {
      s.t += dt;
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(s.t * 1.7);
      ctx.fillStyle = '#c9d6ff';
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }
    ctx.globalAlpha = 1;
    if (!document.hidden && now > next) { launch(); next = now + 900 + Math.random() * 1400; }
    rockets = rockets.filter((r) => {
      r.y += r.vy * dt * 60;
      ctx.fillStyle = r.c;
      ctx.fillRect(r.x - 1, r.y, 2, 8);
      if (r.y <= r.top) { burst(r); return false; }
      return true;
    });
    sparks = sparks.filter((p) => {
      p.vy += 0.035 * dt * 60; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx * dt * 60; p.y += p.vy * dt * 60;
      p.life -= dt * 0.75;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2); ctx.fill();
      return p.life > 0;
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  function start() {
    if (running || !visible || document.hidden) return;
    running = true; last = performance.now();
    requestAnimationFrame(frame);
  }
  // Pause when the hero is scrolled away or the tab is hidden, to save battery.
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; start(); }).observe(canvas);
  document.addEventListener('visibilitychange', start);
  addEventListener('resize', resize);
  resize();
  start();
})();
