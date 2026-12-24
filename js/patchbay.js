// The hero patchbay: choose a goal, cables re-plug through the fundamentals to a project.
// Each cable is a small rope simulation (verlet points with fixed-length links).
(() => {
  const rack = document.getElementById('rack');
  if (!rack) return;

  const GOALS = {
    sales: { mods: ['problem', 'process', 'ai'], title: 'Smart Quotation Tool', text: 'An AI-powered quoting product for equipment and machinery, from client discovery to production release.', href: 'work/quotation.html' },
    profit: { mods: ['process', 'data', 'measure'], title: 'Enterprise Warehouse Management Suite', text: 'A suite of eight connected products for large-scale warehouse and logistics operations.', href: 'work/warehouse.html' },
    loyalty: { mods: ['problem', 'data', 'prototype'], title: 'Automotive and spare parts', text: 'Current freelance work on stock, customers and quotes for businesses in the trade.', href: 'work/automotive.html' }
  };
  const COLOURS = ['--tangerine', '--lemon', '--sky', '--tangerine'];
  const POINTS = 16;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const svg = rack.querySelector('svg');
  const $ = (s) => rack.querySelector(s);
  const el = (name, attrs) => {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    svg.append(n);
    return n;
  };

  const shadows = COLOURS.map(() => el('path', { fill: 'none', style: 'stroke: var(--ink)', 'stroke-opacity': .25, 'stroke-width': 9, transform: 'translate(4 8)' }));
  const ropes = COLOURS.map((c, i) => ({
    path: el('path', { fill: 'none', style: `stroke: var(${c})`, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    shadow: shadows[i], pts: null, from: null, to: null, link: 0
  }));
  const plugs = Array.from({ length: 5 }, () => el('circle', { r: 10, style: 'fill: var(--ink)', stroke: '#fff', 'stroke-width': 3 }));

  let goal = 'sales', frame = 0, quiet = 0, pointer = null;

  const centre = (node) => {
    const r = rack.getBoundingClientRect(), b = node.getBoundingClientRect();
    return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2 };
  };

  const stacked = matchMedia('(max-width: 860px)'); // one column: shorter cables, so they hang clear of the text
  const target = () => {
    const [stretch, slack] = stacked.matches ? [1.02, 6] : [1.08, 26];
    const stops = [$(`[data-goal=${goal}] .jack`), ...GOALS[goal].mods.map((m) => $(`[data-mod=${m}] .jack`)), $('.out .jack')].map(centre);
    ropes.forEach((r, i) => {
      r.from = stops[i];
      r.to = stops[i + 1];
      r.link = (Math.hypot(r.to.x - r.from.x, r.to.y - r.from.y) * stretch + slack) / (POINTS - 1);
      r.pts ||= Array.from({ length: POINTS }, (_, k) => {
        const t = k / (POINTS - 1), x = r.from.x + (r.to.x - r.from.x) * t, y = r.from.y + (r.to.y - r.from.y) * t;
        return { x, y, px: x, py: y };
      });
    });
  };

  const step = (ease) => {
    let energy = 0;
    for (const r of ropes) {
      const last = POINTS - 1;
      r.pts.forEach((p, i) => {
        if (i === 0 || i === last) {
          const t = i ? r.to : r.from;
          p.px = p.x; p.py = p.y;
          p.x += (t.x - p.x) * ease; p.y += (t.y - p.y) * ease;
        } else {
          let vx = (p.x - p.px) * .94, vy = (p.y - p.py) * .94;
          if (pointer) {
            const dx = p.x - pointer.x, dy = p.y - pointer.y, d = Math.hypot(dx, dy) || 1;
            if (d < 46) { vx += dx / d * (46 - d) * .12; vy += dy / d * (46 - d) * .12; }
          }
          p.px = p.x; p.py = p.y;
          p.x += vx; p.y += vy + .7;
        }
      });
      for (let n = 0; n < 14; n++) {
        for (let i = 0; i < last; i++) {
          const a = r.pts[i], b = r.pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          const push = (d - r.link) / d, wa = i === 0 ? 0 : i + 1 === last ? 1 : .5, wb = i + 1 === last ? 0 : i === 0 ? 1 : .5;
          a.x += dx * push * wa; a.y += dy * push * wa;
          b.x -= dx * push * wb; b.y -= dy * push * wb;
        }
      }
      for (const p of r.pts) energy = Math.max(energy, Math.abs(p.x - p.px) + Math.abs(p.y - p.py));
    }
    return energy;
  };

  const draw = () => {
    for (const r of ropes) {
      const p = r.pts;
      let d = `M${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
      for (let i = 1; i < POINTS - 1; i++) d += `Q${p[i].x.toFixed(1)} ${p[i].y.toFixed(1)} ${((p[i].x + p[i + 1].x) / 2).toFixed(1)} ${((p[i].y + p[i + 1].y) / 2).toFixed(1)}`;
      d += `L${p[POINTS - 1].x.toFixed(1)} ${p[POINTS - 1].y.toFixed(1)}`;
      r.path.setAttribute('d', d);
      r.shadow.setAttribute('d', d);
    }
    plugs.forEach((c, i) => {
      const p = i < 4 ? ropes[i].pts[0] : ropes[3].pts[POINTS - 1];
      c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
    });
  };

  const loop = () => {
    quiet = step(.16) < .12 ? quiet + 1 : 0;
    draw();
    frame = quiet > 30 ? 0 : requestAnimationFrame(loop);
  };
  const run = () => {
    quiet = 0;
    if (still.matches) {
      for (let i = 0; i < 260; i++) step(1);
      draw();
    } else if (!frame) frame = requestAnimationFrame(loop);
  };

  // Optional sound: one soft pluck per connection. Off until the visitor turns it on.
  let audio = null;
  const pluck = () => {
    if (!audio) return;
    const root = { sales: 220, profit: 196, loyalty: 246.94 }[goal];
    [1, 1.25, 1.5, 2].forEach((ratio, i) => {
      const t = audio.currentTime + i * .09, osc = audio.createOscillator(), gain = audio.createGain();
      osc.type = 'triangle';
      osc.frequency.value = root * ratio;
      gain.gain.setValueAtTime(.0001, t);
      gain.gain.exponentialRampToValueAtTime(.14, t + .01);
      gain.gain.exponentialRampToValueAtTime(.0001, t + .7);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + .75);
    });
  };
  const sound = document.getElementById('sound');
  sound.hidden = false;
  sound.addEventListener('click', () => {
    const on = !audio;
    if (on) audio = new AudioContext(); else { audio.close(); audio = null; }
    sound.textContent = on ? 'Turn sound off' : 'Turn sound on';
    pluck();
  });

  const choose = (key) => {
    goal = key;
    const g = GOALS[key];
    rack.querySelectorAll('[data-goal]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.goal === key));
    rack.querySelectorAll('[data-mod]').forEach((m) => m.classList.toggle('on', g.mods.includes(m.dataset.mod)));
    $('.out h2').textContent = g.title;
    $('.out p').textContent = g.text;
    $('.out a').href = g.href;
    $('#uses').textContent = `Uses: ${g.mods.map((m) => $(`[data-mod=${m}] b`).textContent).join(', ')}.`;
    target();
    run();
  };

  rack.querySelectorAll('[data-goal]').forEach((b) => b.addEventListener('click', () => { choose(b.dataset.goal); pluck(); }));
  rack.addEventListener('pointermove', (e) => {
    if (still.matches || e.pointerType === 'touch') return;
    const r = rack.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    run();
  });
  rack.addEventListener('pointerleave', () => { pointer = null; });
  choose(goal);
  new ResizeObserver(() => { target(); run(); }).observe(rack);
})();
