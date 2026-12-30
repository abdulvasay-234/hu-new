const COLOURS = ['#E77C50', '#83DDE0', '#F2F0E6'];
const NAMES = ['IDEA', 'TEAM', 'PROTOTYPE', 'DEMO', 'SHIP'];
const NS = 'http://www.w3.org/2000/svg';

const clamp = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const through = (el) => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (r.height - window.innerHeight || 1));
};

export const initHomeBuild = () => {
  const crane = document.querySelector('.hb-crane');
  const run = document.querySelector('.hb-run');
  if (!crane && !run) return;

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pinned = window.matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)');

  document.querySelectorAll('.hb-wall').forEach((wall, wi) => {
    wall.replaceChildren();
    for (let k = 0; k < 18; k += 1) {
      const brick = document.createElement('b');
      brick.style.setProperty('--d', `${(17 - k) * 0.18 + wi * 0.5}s`);
      wall.append(brick);
    }
  });

  const blocks = NAMES.map((name, i) => {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<rect x="-130" width="260" height="68" fill="${COLOURS[i % 3]}"/><text y="45" text-anchor="middle" fill="#0E2028">${name}</text>`;
    document.querySelector('#hb-blocks')?.append(g);
    return g;
  });
  const cable = document.querySelector('#hb-cable');
  const trolley = document.querySelector('#hb-trolley');
  const flag = document.querySelector('#hb-flag');
  const steps = [...document.querySelectorAll('.hb-steps li')];

  const drawCrane = (p) => {
    const s = Math.min(p * 5.4, 5);
    const i = Math.min(4, Math.floor(s));
    const t = s >= 5 ? 1 : s - i;
    let hx = 470;
    let hy = 110;
    blocks.forEach((g, j) => {
      const rest = 560 - (j + 1) * 72;
      const x0 = 250 + (j % 2 ? 14 : -14);
      g.style.opacity = j > i ? 0 : 1;
      if (j < i) g.setAttribute('transform', `translate(${x0},${rest})`);
      if (j !== i) return;
      const x = lerp(470, x0, ease(clamp(t / 0.4)));
      const y = lerp(100, rest, ease(clamp((t - 0.4) / 0.45)));
      g.setAttribute('transform', `translate(${x},${y})`);
      hx = x;
      hy = t > 0.85 ? lerp(rest, 100, ease(clamp((t - 0.85) / 0.15))) : y;
    });
    cable?.setAttribute('x1', hx);
    cable?.setAttribute('x2', hx);
    cable?.setAttribute('y2', hy);
    trolley?.setAttribute('x', hx - 20);
    flag?.setAttribute('opacity', p > 0.95 ? 1 : 0);
    flag?.setAttribute('transform', 'translate(14,12)');
    steps.forEach((li, j) => li.classList.toggle('on', j === i));
  };

  const track = run?.querySelector('.hb-track');
  let distance = 0;

  const frame = () => {
    if (crane) drawCrane(calm ? 1 : through(crane));
    if (track) track.style.transform = pinned.matches ? `translateX(${-through(run) * distance}px)` : '';
  };
  const size = () => {
    if (track) {
      distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      run.style.height = pinned.matches ? `${distance + window.innerHeight}px` : '';
    }
    frame();
  };

  let busy = false;
  window.addEventListener('scroll', () => {
    if (busy) return;
    busy = true;
    requestAnimationFrame(() => { frame(); busy = false; });
  }, { passive: true });
  window.addEventListener('resize', size);
  window.addEventListener('load', size);
  size();
};
