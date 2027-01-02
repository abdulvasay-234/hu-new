// Paste a form link here (for example a Google Form that does not collect emails)
// to offer anonymous reporting. Leave it empty until that form exists.
const ANONYMOUS_FORM_URL = '';
const REPORT_EMAIL = 'hackunion17@gmail.com';

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';

const initCircle = () => {
  const svg = document.querySelector('[data-cc-net]');
  if (!svg) return;
  const colours = ['#e77c50', '#83dde0', '#0e2028', '#b9c9c7'];
  const shapes = [
    'M0-26a26 26 0 1 1 0 52a26 26 0 1 1 0-52z', 'M-23-23h46v46h-46z', 'M0-30L28 22H-28z',
    'M0-30L26-15V15L0 30L-26 15V-15z', 'M-26 26V0a26 26 0 0 1 52 0v26z', 'M0-32L32 0L0 32L-32 0z',
    'M-10-28h20v18h18v20h-18v18h-20v-18h-18v-20h18z'
  ];
  const links = document.createElementNS(NS, 'g');
  const dots = document.createElementNS(NS, 'g');
  svg.append(links, dots);
  const nodes = [];

  const add = (isYou) => {
    const i = nodes.length;
    // golden-angle spiral keeps every newcomer in open space
    const radius = 48 * Math.sqrt(i + 0.6);
    const angle = i * 2.39996;
    const node = { x: 300 + radius * Math.cos(angle) * 1.05, y: 300 + radius * Math.sin(angle) * 1.05, phase: Math.random() * 6 };
    const g = document.createElementNS(NS, 'g');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', shapes[i % shapes.length]);
    path.setAttribute('fill', isYou ? '#e77c50' : colours[i % colours.length]);
    path.setAttribute('stroke', '#0e2028');
    path.setAttribute('stroke-width', isYou ? 5 : 2);
    path.setAttribute('class', 'cc-shape');
    path.style.animationDelay = calm || i >= 18 ? '0s' : `${i * 0.09}s`;
    g.append(path);
    dots.append(g);
    node.g = g;
    // link to the two nearest people already here
    node.links = [...nodes]
      .sort((a, b) => Math.hypot(a.x - node.x, a.y - node.y) - Math.hypot(b.x - node.x, b.y - node.y))
      .slice(0, 2)
      .map((other) => {
        const line = document.createElementNS(NS, 'line');
        line.setAttribute('class', 'cc-link');
        line.setAttribute('pathLength', '1');
        links.append(line);
        return { line, other };
      });
    nodes.push(node);
  };

  const place = (time) => {
    nodes.forEach((n) => {
      n.cx = n.x + (calm ? 0 : Math.sin(time / 900 + n.phase) * 7);
      n.cy = n.y + (calm ? 0 : Math.cos(time / 1100 + n.phase) * 7);
      n.g.setAttribute('transform', `translate(${n.cx},${n.cy})`);
    });
    nodes.forEach((n) => n.links.forEach(({ line, other }) => {
      line.setAttribute('x1', n.cx);
      line.setAttribute('y1', n.cy);
      line.setAttribute('x2', other.cx);
      line.setAttribute('y2', other.cy);
    }));
  };

  for (let i = 0; i < 18; i += 1) add(false);
  place(0);

  const button = document.querySelector('[data-cc-add]');
  const count = document.querySelector('[data-cc-count]');
  let joined = 0;
  button?.addEventListener('click', () => {
    add(true);
    place(performance.now());
    joined += 1;
    count.textContent = 'You’re in. There is room for the next person too.';
    if (joined >= 14) {
      button.disabled = true;
      count.textContent = 'The circle is full here. The community isn’t.';
    }
  });

  if (!calm) {
    let visible = true;
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(svg);
    const tick = (time) => {
      if (visible) place(time);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
};

const initHello = () => {
  const holder = document.querySelector('[data-cc-hello]');
  if (!holder || calm) return;
  const words = [['en', 'Welcome'], ['te', 'స్వాగతం'], ['hi', 'स्वागत है'], ['ur', 'خوش آمدید'], ['ta', 'நல்வரவு'], ['kn', 'ಸ್ವಾಗತ'], ['bn', 'স্বাগতম']];
  let i = 0;
  // stops after two rounds so nothing moves forever beside the text
  const id = setInterval(() => {
    i += 1;
    const [lang, text] = words[i % words.length];
    const span = document.createElement('span');
    span.lang = lang;
    span.dir = 'auto';
    span.textContent = text;
    holder.replaceChildren(span);
    if (i === words.length * 2) clearInterval(id);
  }, 1600);
};

const initScroll = () => {
  const pledge = document.querySelector('[data-cc-words]');
  if (pledge && !calm) {
    pledge.innerHTML = pledge.textContent.trim().split(' ').map((w) => `<span>${w}</span>`).join(' ');
    const words = [...pledge.children];
    const draw = () => {
      const r = pledge.getBoundingClientRect();
      const p = (window.innerHeight * 0.9 - r.top) / (r.height + window.innerHeight * 0.25);
      words.forEach((w, i) => w.classList.toggle('on', i < p * words.length));
    };
    window.addEventListener('scroll', draw, { passive: true });
    window.addEventListener('resize', draw);
    draw();
  }

  const items = document.querySelectorAll('[data-cc-reveal]');
  if (calm || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    observer.unobserve(entry.target);
  }), { threshold: 0.2 });
  items.forEach((item) => { item.classList.add('cc-wait'); observer.observe(item); });
};

const initReport = () => {
  const form = document.querySelector('[data-cc-form]');
  if (!form) return;
  const status = form.querySelector('[data-cc-status]');
  const build = () => {
    const data = new FormData(form);
    const value = (name) => String(data.get(name) || '').trim() || 'Not given';
    return `What happened:\n${value('what')}\n\nWhere: ${value('where')}\nWhen: ${value('when')}\nWho was involved: ${value('who')}\nContact me: ${value('contact')}`;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    window.location.href = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent('Code of Conduct report')}&body=${encodeURIComponent(build())}`;
    status.textContent = `Your email app should open. Press send there. If nothing opens, use “Copy report” and email ${REPORT_EMAIL}.`;
  });

  form.querySelector('[data-cc-copy]').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try {
      await navigator.clipboard.writeText(build());
      status.textContent = `Copied. Paste it into an email to ${REPORT_EMAIL}.`;
    } catch {
      status.textContent = `Couldn’t copy here. Please email ${REPORT_EMAIL} and describe what happened.`;
    }
  });

  if (ANONYMOUS_FORM_URL) {
    const link = form.querySelector('[data-cc-anon-link]');
    link.href = ANONYMOUS_FORM_URL;
    link.hidden = false;
    const answer = document.querySelector('[data-cc-anon]');
    if (answer) answer.textContent = 'Yes. Use the anonymous report link in the reporting section. Without contact details we may not be able to follow up with you.';
  }
};

initCircle();
initHello();
initScroll();
initReport();
