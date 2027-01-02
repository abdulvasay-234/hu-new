import { guildSeasons } from '../data/guild-data.js';

const MAIL = 'mailto:hackunion17@gmail.com?subject=';
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isOpen = (s) => s.status === 'open' && /^https:\/\//.test(s.registerUrl);

const registerButton = (s) => (isOpen(s)
  ? `<a class="bg-btn bg-btn--orange" href="${esc(s.registerUrl)}" target="_blank" rel="noopener noreferrer">Register for Season ${s.number}</a>`
  : `<a class="bg-btn bg-btn--orange" href="${MAIL}${encodeURIComponent(`Tell me when Builders Guild ${s.number} registration opens`)}">Email me when it opens</a>`);

const seasonPanel = (s) => {
  const past = s.status === 'past';
  return `
    ${s.sample ? '<p class="bg-sample">Sample content. Real details will replace this.</p>' : ''}
    <div class="bg-season__grid">
      <div class="bg-season__intro">
        <p class="bg-status">${past ? 'Wrapped' : isOpen(s) ? 'Registration open' : 'Registration not open yet'}</p>
        <h3>${esc(s.theme)}</h3>
        <p class="bg-meta">${esc(s.date)}, ${esc(s.venue)}</p>
        <p>${esc(s.summary)}</p>
        ${past ? '' : registerButton(s)}
      </div>
      <div>
        <h4>${past ? 'Sessions shared' : 'Sessions being planned'}</h4>
        <ul class="bg-list">${s.sessions.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
      <div>
        <h4>${past ? 'Built in the room' : 'What gets built'}</h4>
        ${s.builds.length
          ? `<ul class="bg-list">${s.builds.map((b) => `<li><strong>${esc(b.name)}</strong>${esc(b.text)}</li>`).join('')}</ul>`
          : '<p>Nothing yet. This part is yours.</p>'}
      </div>
    </div>
    ${s.photos.length ? `<div class="bg-photos">${s.photos.map((p, i) => `
      <figure style="--r:${[-2, 1.5, -1][i % 3]}deg">
        <img src="../images/gallery-optimized/${esc(p)}.jpg" alt="Community members at a HackUnion event" loading="lazy" />
        ${s.sample ? '<figcaption>Placeholder photo from OpenBuild Week</figcaption>' : ''}
      </figure>`).join('')}</div>` : ''}`;
};

const initSeasons = () => {
  const tabs = document.querySelector('[data-bg-tabs]');
  const panel = document.querySelector('[data-bg-panel]');
  const next = guildSeasons.find((s) => s.status !== 'past');
  const hero = document.querySelector('[data-bg-next]');

  if (hero && next) {
    hero.innerHTML = `
      <p class="bg-status">${isOpen(next) ? 'Registration open' : 'Up next'}</p>
      <h2>Season ${next.number}: ${esc(next.theme)}</h2>
      <p>${esc(next.date)}, ${esc(next.venue)}${next.sample ? ' (sample)' : ''}</p>
      ${registerButton(next)}`;
  }

  if (!tabs || !panel || !guildSeasons.length) {
    return;
  }

  tabs.innerHTML = guildSeasons.map((s) => `<button type="button" role="tab" id="bg-tab-${s.number}" aria-controls="bg-panel">Season ${s.number}</button>`).join('');
  const buttons = [...tabs.children];

  const select = (index) => {
    buttons.forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === index));
      b.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', buttons[index].id);
    panel.innerHTML = seasonPanel(guildSeasons[index]);
  };

  buttons.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (step) {
        const to = (i + step + buttons.length) % buttons.length;
        select(to);
        buttons[to].focus();
      }
    });
  });
  select(0);
};

const initWalk = () => {
  const scene = document.querySelector('[data-bg-scene]');
  const steps = [...document.querySelectorAll('[data-bg-step]')];
  if (!scene || !steps.length) {
    return;
  }
  let frame = 0;
  const update = () => {
    frame = 0;
    // The active step is the last one whose top has passed the reading line.
    const line = window.innerHeight * (window.innerWidth > 900 ? 0.55 : 0.75);
    const current = steps.reduce((found, step, i) => (step.getBoundingClientRect().top < line ? i : found), 0);
    scene.dataset.bgScene = String(current + 1);
    steps.forEach((step, i) => step.classList.toggle('is-current', i === current));
  };
  const queue = () => {
    frame = frame || window.requestAnimationFrame(update);
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
};

const initWall = () => {
  const wall = document.querySelector('[data-bg-wall]');
  const form = document.querySelector('[data-bg-form]');
  if (!wall) {
    return;
  }
  wall.addEventListener('click', (event) => {
    const note = event.target.closest('button[aria-pressed]');
    note?.setAttribute('aria-pressed', String(note.getAttribute('aria-pressed') !== 'true'));
  });
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = form.querySelector('input');
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    const note = document.createElement('a');
    note.className = 'bg-note bg-note--mine';
    note.href = `${MAIL}${encodeURIComponent('A problem for Builders Guild')}&body=${encodeURIComponent(text)}`;
    note.innerHTML = `<span>${esc(text)}</span><small>Yours. Select to email it to us.</small>`;
    wall.prepend(note);
    input.value = '';
  });
};

const initCrew = () => {
  const box = document.querySelector('[data-bg-crew]');
  if (!box) {
    return;
  }
  const roles = [...box.querySelectorAll('input')];
  const table = box.querySelector('[data-bg-table]');
  const verdict = box.querySelector('[data-bg-verdict]');

  const render = () => {
    const picked = roles.filter((r) => r.checked);
    const has = (v) => picked.some((r) => r.value === v);
    roles.forEach((r) => {
      r.disabled = !r.checked && picked.length >= 5;
    });
    table.innerHTML = picked.map((r, i) => {
      const angle = (i / picked.length) * Math.PI * 2 - Math.PI / 2;
      return `<span class="bg-seat" data-shape="${r.dataset.shape}" style="--x:${(50 + 37 * Math.cos(angle)).toFixed(1)}%;--y:${(50 + 37 * Math.sin(angle)).toFixed(1)}%"><i></i>${esc(r.value)}</span>`;
    }).join('');

    let text = 'Good mix. Different people will catch different problems.';
    if (!picked.length) text = 'Pick who sits at your table.';
    else if (picked.length === 1) text = 'A crew starts with a second person.';
    else if (!has('Coder')) text = 'Great ideas here. Who will help build the first version?';
    else if (!has('Designer')) text = 'It may work. Who makes sure people can use it?';
    else if (!has('First-timer')) text = 'Save a seat for a first-timer. Their questions find the gaps.';
    else if (picked.length < 4) text = 'Nearly there. Add someone who knows the problem or can tell its story.';
    verdict.textContent = text;
  };
  box.addEventListener('change', render);
  render();
};

export const initBuildersGuild = () => {
  initSeasons();
  initWalk();
  initWall();
  initCrew();
};
