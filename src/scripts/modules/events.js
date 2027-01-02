import { events } from '../data/events-data.js';

const SERIES = {
  obw: { label: 'OpenBuild Week', colour: '#83dde0' },
  'builders-day': { label: 'Builders Day', colour: '#e77c50' },
  'dev-days': { label: 'Copilot Dev Days', colour: '#0e2028' },
  meetup: { label: 'Meetups and workshops', colour: '#b9c9c7' }
};

const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);

const pad = (n) => String(n).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const format = (iso, options) => new Intl.DateTimeFormat('en-IN', options).format(new Date(`${iso}T12:00:00`));

const linkHtml = ({ label, href }) => `<a href="${escape(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escape(label)}</a>`;

const row = (event) => `
  <li class="ev-row" id="${event.id}" tabindex="-1" data-series="${event.series}" style="--c:${SERIES[event.series].colour}">
    <p class="ev-date">${event.date
    ? `<time datetime="${event.date}"><b>${format(event.date, { day: 'numeric' })}</b> ${format(event.date, { month: 'short', year: 'numeric' })}</time>`
    : 'Date to be added'}</p>
    <div>
      <p class="ev-series">${SERIES[event.series].label}</p>
      <h3>${escape(event.title)}</h3>
      ${event.place ? `<p class="ev-place">${escape(event.place)}</p>` : ''}
      <p>${escape(event.summary)}</p>
      <p class="ev-links">${event.links.map(linkHtml).join('')}</p>
    </div>
  </li>`;

export const initEvents = () => {
  const root = document.querySelector('[data-events]');
  if (!root) return;

  const all = events.map((event, i) => ({ ...event, id: `event-${i}` }));
  const upcoming = all.filter((e) => e.date && e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = all.filter((e) => !upcoming.includes(e))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const q = (name) => root.querySelector(`[data-ev="${name}"]`);

  if (upcoming.length) {
    q('upcoming').innerHTML = upcoming.map(row).join('');
    q('empty').hidden = true;
  }
  q('past').innerHTML = past.map(row).join('');

  // one block per past event, oldest at the bottom
  q('wall').innerHTML = [...past].reverse().map((e, i) => `
    <button type="button" class="ev-block" data-go="${e.id}" style="--c:${SERIES[e.series].colour};--i:${i}">
      <span>${escape(e.title.replace('OpenBuild Week at ', '').replace('GitHub Copilot ', '').replace(': OpenBuild Week grand finale', ''))}</span>
    </button>`).join('');

  const used = Object.keys(SERIES).filter((key) => past.some((e) => e.series === key));
  q('filters').innerHTML = [['all', 'All events'], ...used.map((k) => [k, SERIES[k].label])]
    .map(([key, label]) => `<button type="button" data-filter="${key}" aria-pressed="${key === 'all'}">${label}</button>`)
    .join('');

  const filter = (key) => {
    let shown = 0;
    root.querySelectorAll('[data-filter]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === key));
    });
    q('past').querySelectorAll('.ev-row').forEach((element) => {
      element.hidden = key !== 'all' && element.dataset.series !== key;
      element.classList.remove('ev-row--in');
      if (!element.hidden) {
        element.style.setProperty('--i', shown);
        shown += 1;
        void element.offsetWidth;
        element.classList.add('ev-row--in');
      }
    });
    q('status').textContent = `${shown} events shown`;
  };

  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.filter) filter(button.dataset.filter);
    if (button.dataset.go) {
      filter('all');
      const target = document.getElementById(button.dataset.go);
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'center' });
      target.focus({ preventScroll: true });
    }
  });
};

initEvents();
