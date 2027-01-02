const esc = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const url = (root, value) => (/^(https?:|mailto:|#|data:)/i.test(value) ? value : `${root}${String(value || '').replace(/^\//, '')}`);
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const HOST_MAIL = 'mailto:hackunion17@gmail.com?subject=Host%20Copilot%20Dev%20Days%20on%20our%20campus';

/* 5x7 letters for the contribution graph */
const FONT = {
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110']
};

const graphSvg = (words, className) => {
  const text = words.join(' ');
  const columns = text.split('').reduce((sum, c) => sum + (c === ' ' ? 3 : 6), 0) + 1;
  const lit = new Set();
  let x = 1;
  text.split('').forEach((c) => {
    if (c === ' ') {
      x += 3;
      return;
    }
    FONT[c].forEach((row, y) => row.split('').forEach((bit, i) => bit === '1' && lit.add(`${x + i},${y + 1}`)));
    x += 6;
  });

  let cells = '';
  for (let col = 0; col < columns; col += 1) {
    for (let row = 0; row < 9; row += 1) {
      const noise = (col * 37 + row * 91 + col * row * 13) % 17;
      const level = lit.has(`${col},${row}`) ? 3 + (noise % 2) : Number(noise === 0);
      cells += `<rect x="${col * 12}" y="${row * 12}" width="9" height="9" rx="2" data-l="${level}" style="--d:${col * 14 + row * 22}ms"/>`;
    }
  }
  return `<svg class="cdd-graph ${className}" viewBox="0 0 ${columns * 12} 108" aria-hidden="true">${cells}</svg>`;
};

const SUGGESTIONS = [
  {
    ask: '// say hello to everyone who showed up',
    code: 'const builders = ["Aisha", "Rohit", "Sana"];\nbuilders.forEach((name) => {\n  console.log(`Hello ${name}, ship it!`);\n});',
    out: 'Hello Aisha, ship it!\nHello Rohit, ship it!\nHello Sana, ship it!'
  },
  {
    ask: '// how long until the demo?',
    code: 'const demoInMinutes = 90;\nconst hours = Math.floor(demoInMinutes / 60);\nconst mins = demoInMinutes % 60;\nconsole.log(`${hours}h ${mins}m left`);',
    out: '1h 30m left'
  },
  {
    ask: '// split builders into teams of 2',
    code: 'const people = ["A", "B", "C", "D"];\nconst teams = [];\nwhile (people.length) teams.push(people.splice(0, 2));\nconsole.log(JSON.stringify(teams));',
    out: '[["A","B"],["C","D"]]'
  }
];

const editor = () => `
  <div class="cdd-editor" data-cdd-editor>
    <div class="cdd-editor__bar">
      <span class="cdd-editor__tab">devday.js</span>
      <span class="cdd-editor__state" data-state>Suggestion ready</span>
    </div>
    <pre class="cdd-editor__code"><code><span class="cdd-ask" data-ask></span>
<span class="cdd-ghost" data-code></span></code></pre>
    <pre class="cdd-editor__out" data-out aria-live="polite">Output appears here.</pre>
    <div class="cdd-editor__actions">
      <button type="button" class="cdd-btn cdd-btn--green" data-accept><kbd>Tab</kbd> Accept suggestion</button>
      <button type="button" class="cdd-btn" data-next>Try another</button>
    </div>
    <p class="cdd-editor__note">A scripted demo, not live Copilot output.</p>
  </div>`;

const initEditor = (scope) => {
  const box = scope.querySelector('[data-cdd-editor]');
  if (!box) {
    return;
  }
  const ask = box.querySelector('[data-ask]');
  const code = box.querySelector('[data-code]');
  const out = box.querySelector('[data-out]');
  const state = box.querySelector('[data-state]');
  const accept = box.querySelector('[data-accept]');
  let index = 0;
  let timer = 0;

  const show = () => {
    const item = SUGGESTIONS[index];
    window.clearInterval(timer);
    box.classList.remove('is-accepted');
    out.textContent = 'Output appears here.';
    state.textContent = 'Typing…';
    code.textContent = '';
    accept.disabled = true;

    const ready = () => {
      ask.textContent = item.ask;
      code.textContent = item.code;
      state.textContent = 'Suggestion ready';
      accept.disabled = false;
    };
    if (still()) {
      ready();
      return;
    }
    let i = 0;
    ask.textContent = '';
    timer = window.setInterval(() => {
      i += 1;
      ask.textContent = item.ask.slice(0, i);
      if (i >= item.ask.length) {
        window.clearInterval(timer);
        ready();
      }
    }, 28);
  };

  const take = () => {
    if (accept.disabled || box.classList.contains('is-accepted')) {
      return;
    }
    box.classList.add('is-accepted');
    state.textContent = 'Accepted. Now read it before you trust it.';
    out.textContent = SUGGESTIONS[index].out;
  };

  accept.addEventListener('click', take);
  accept.addEventListener('keydown', (event) => {
    // Tab accepts only while the button has focus and a suggestion is waiting, so keyboard users are never trapped.
    if (event.key === 'Tab' && !event.shiftKey && !box.classList.contains('is-accepted') && !accept.disabled) {
      event.preventDefault();
      take();
    }
  });
  box.querySelector('[data-next]').addEventListener('click', () => {
    index = (index + 1) % SUGGESTIONS.length;
    show();
  });
  show();
};

const list = (items) => (Array.isArray(items) ? items : []);

const photos = (edition, root) => (list(edition.photos).length ? `
  <div class="cdd-photos">
    ${edition.photos.map((p) => `<img src="${esc(url(root, p.src))}" alt="${esc(p.alt)}" loading="lazy" decoding="async" />`).join('')}
  </div>` : '');

const pullRequest = (edition, root, number) => `
  <article class="cdd-pr">
    <div class="cdd-pr__head">
      <span class="cdd-pr__badge">Merged</span>
      <h3>Dev Days ${esc(edition.edition)} <span>#${number}</span></h3>
      <p>${esc(edition.dateLabel)}, ${esc(edition.venue)}, ${esc(edition.location)}</p>
    </div>
    <div class="cdd-pr__body">
      <p>${esc(edition.description)}</p>
      <ul>${list(edition.highlights).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      ${photos(edition, root)}
      <a class="cdd-link" href="${esc(url(root, edition.eventUrl))}">Open Dev Days ${esc(edition.edition)}</a>
    </div>
  </article>`;

const flow = (steps) => `
  <section class="cdd-block cdd-flow" aria-labelledby="cdd-flow-title">
    <h2 id="cdd-flow-title">How a Dev Day runs</h2>
    <ol class="cdd-branch" data-cdd-reveal>
      ${list(steps).map((s, i) => `<li style="--i:${i}"><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></li>`).join('')}
    </ol>
  </section>`;

const diff = (items, title) => `
  <section class="cdd-block cdd-inside" aria-labelledby="cdd-inside-title">
    <h2 id="cdd-inside-title">${esc(title)}</h2>
    <div class="cdd-diff" data-cdd-reveal>
      <p class="cdd-diff__file">your-campus/dev-day.md</p>
      <ul>${list(items).map((item, i) => `<li style="--i:${i}">${esc(item)}</li>`).join('')}</ul>
    </div>
  </section>`;

const nextUp = (root) => `
  <section class="cdd-block cdd-next" aria-labelledby="cdd-next-title">
    <span class="cdd-pr__badge cdd-pr__badge--draft">Draft</span>
    <h2 id="cdd-next-title">The next Dev Day isn’t scheduled yet.</h2>
    <p>Want it at your college or community? Tell us where you are, and join HackUnion to hear when dates open.</p>
    <div class="cdd-actions">
      <a class="cdd-btn cdd-btn--green" href="${HOST_MAIL}">Ask us to host one</a>
      <a class="cdd-btn" href="${esc(url(root, 'socials/'))}">Join HackUnion</a>
      <a class="cdd-link" href="${esc(url(root, 'certificates/'))}">Get your certificate</a>
    </div>
  </section>
  <p class="cdd-legal">Community pages by HackUnion. GitHub and GitHub Copilot are trademarks of their owners.</p>`;

const seriesView = (series, editions, root) => `
  <section class="cdd-hero" aria-labelledby="cdd-title">
    <h1 id="cdd-title" class="cdd-sr">GitHub Copilot Dev Days by HackUnion</h1>
    ${graphSvg(['DEV', 'DAYS'], 'cdd-graph--hero')}
    <div class="cdd-hero__grid">
      <div class="cdd-hero__copy">
        <p class="cdd-hero__name">GitHub Copilot<br />Dev Days</p>
        <p class="cdd-hero__text">${esc(series.tagline)}</p>
        <div class="cdd-actions">
          <a class="cdd-btn cdd-btn--white" href="#editions">See past editions</a>
          <a class="cdd-btn" href="${HOST_MAIL}">Host one with us</a>
        </div>
      </div>
      ${editor()}
    </div>
  </section>
  ${flow(series.experienceSteps)}
  ${diff(series.insideItems, 'What’s in the room')}
  <section class="cdd-block" id="editions" aria-labelledby="cdd-editions-title">
    <h2 id="cdd-editions-title">Editions so far</h2>
    <div class="cdd-prs">${editions.map((e, i) => pullRequest(e, root, editions.length - i)).join('')}</div>
  </section>
  ${nextUp(root)}`;

const editionView = (edition, root) => `
  <section class="cdd-hero cdd-hero--edition" aria-labelledby="cdd-title">
    <a class="cdd-link" href="${esc(url(root, 'copilot-dev-days/'))}">All Dev Days</a>
    <span class="cdd-pr__badge">Merged</span>
    <h1 id="cdd-title">GitHub Copilot<br />Dev Days ${esc(edition.edition)}</h1>
    <p class="cdd-hero__text">${esc(edition.description)}</p>
    <dl class="cdd-facts">
      <div><dt>Date</dt><dd>${esc(edition.dateLabel)}</dd></div>
      <div><dt>Format</dt><dd>${esc(edition.venue)}</dd></div>
      <div><dt>City</dt><dd>${esc(edition.location)}</dd></div>
    </dl>
    ${graphSvg(['DEV', 'DAYS'], 'cdd-graph--foot')}
  </section>
  <section class="cdd-block" aria-labelledby="cdd-built-title">
    <h2 id="cdd-built-title">What we worked on</h2>
    <ul class="cdd-cards">
      ${list(edition.community).map((c) => `<li><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p></li>`).join('')}
    </ul>
    ${photos(edition, root)}
  </section>
  ${diff(edition.inside, 'What was in the room')}
  ${nextUp(root)}`;

const reveal = (scope) => {
  const targets = scope.querySelectorAll('[data-cdd-reveal], .cdd-graph');
  if (still() || !('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.2 });
  targets.forEach((t) => observer.observe(t));
};

const addSchema = (data, mode, root) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': mode === 'edition' ? 'Event' : 'EventSeries',
    name: data.title,
    description: data.description || data.tagline,
    ...(mode === 'edition' ? { startDate: data.date, location: { '@type': 'Place', name: data.venue, address: data.location } } : {}),
    organizer: { '@type': 'Organization', name: 'HackUnion', url: new URL(root, window.location.href).toString() }
  });
  document.head.append(script);
};

const getJson = async (path) => {
  const response = await fetch(path, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Failed to load ${path}`);
  }
  return response.json();
};

export const initCopilotDevDays = async () => {
  const container = document.querySelector('[data-copilot-dev-days-app]');
  const { siteRoot: root = '../', copilotDevDaysMode: mode = 'series', devdaysIndexPath, devdaysEdition } = document.body.dataset;

  if (!container || !devdaysIndexPath) {
    return;
  }

  try {
    const series = await getJson(url(root, devdaysIndexPath));
    const summaries = list(series.editions);

    if (mode === 'edition') {
      const summary = summaries.find((s) => s.id === devdaysEdition);
      const edition = await getJson(url(root, summary.dataPath));
      container.innerHTML = editionView(edition, root);
      addSchema(edition, mode, root);
    } else {
      const editions = await Promise.all(summaries.map((s) => getJson(url(root, s.dataPath))));
      container.innerHTML = seriesView(series, editions, root);
      addSchema(series, mode, root);
    }

    initEditor(container);
    reveal(container);
  } catch (error) {
    console.error(error);
    container.innerHTML = `<section class="cdd-block"><h1>Dev Days didn’t load.</h1><p>Refresh the page, or <a class="cdd-link" href="${esc(url(root, 'events/'))}">see all HackUnion events</a>.</p></section>`;
  }
};
