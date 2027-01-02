import { builderDay } from '../data/builders-day-data.js';

const MAIL = 'mailto:hackunion17@gmail.com?subject=';
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const safe = (u) => /^https:\/\//.test(u || '');
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const tag = (item) => (item.sample ? '<span class="bd-tag">Sample</span>' : '');

// One replayable hackathon: each stage unlocks one more part of the app.
const STAGES = [
  ['Kickoff', 'Teams meet. Someone says “what if we…”', 'team formed'],
  ['Idea', 'The big idea shrinks to one problem you can solve today.', 'problem statement written'],
  ['Sketch', 'Screens on paper before a single line of code.', 'add wireframe'],
  ['Build', 'One feature works. Everyone cheers too early.', 'add working list view'],
  ['Stuck', 'A bug at the worst moment. Ask a mentor.', 'fix: why was it undefined'],
  ['Ship', 'Submit before the deadline, not at it.', 'deploy and submit'],
  ['Demo', 'Show the problem, then the product. Two minutes.', 'update readme, breathe']
];

const initClock = () => {
  const box = document.querySelector('[data-bd-replay]');
  if (!box) {
    return;
  }
  const range = box.querySelector('input');
  const play = box.querySelector('[data-bd-play]');
  const log = box.querySelector('[data-bd-log]');
  let timer = 0;

  const render = () => {
    const i = Number(range.value);
    const [name, line] = STAGES[i];
    box.dataset.bdReplay = String(i);
    box.querySelector('[data-bd-stage]').textContent = name;
    box.querySelector('[data-bd-line]').textContent = line;
    range.setAttribute('aria-valuetext', `${name}. ${line}`);
    log.innerHTML = STAGES.slice(0, i + 1).reverse().map((s) => `<li>${esc(s[2])}</li>`).join('');
  };
  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
    play.textContent = 'Play the day';
  };

  range.addEventListener('input', () => {
    stop();
    render();
  });
  play.addEventListener('click', () => {
    if (timer) {
      stop();
      return;
    }
    if (Number(range.value) === STAGES.length - 1) {
      range.value = '0';
      render();
    }
    play.textContent = 'Pause';
    timer = window.setInterval(() => {
      range.value = String(Number(range.value) + 1);
      render();
      if (Number(range.value) === STAGES.length - 1) {
        stop();
      }
    }, still() ? 2500 : 1600);
  });
  render();
};

const initNext = () => {
  const box = document.querySelector('[data-bd-next]');
  if (!box) {
    return;
  }
  const { title, date, registerUrl } = builderDay.next;
  const target = Date.parse(date);
  const digits = [...box.querySelectorAll('[data-bd-digit]')];
  const note = box.querySelector('[data-bd-when]');
  const action = box.querySelector('[data-bd-action]');

  box.querySelector('h2').textContent = title;
  action.href = safe(registerUrl) ? registerUrl : `${MAIL}${encodeURIComponent('Tell me about the next Builders Day')}`;
  action.textContent = safe(registerUrl) ? 'Register your team' : 'Email me when it’s announced';

  if (!target || target <= Date.now()) {
    note.textContent = 'Date to be announced.';
    box.querySelector('.bd-count').hidden = true;
    return;
  }
  note.textContent = new Date(target).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const tick = () => {
    let left = Math.max(0, Math.floor((target - Date.now()) / 1000));
    [86400, 3600, 60, 1].forEach((size, i) => {
      digits[i].textContent = String(Math.floor(left / size)).padStart(2, '0');
      left %= size;
    });
  };
  tick();
  window.setInterval(tick, 1000);
};

const initHackathons = () => {
  const list = document.querySelector('[data-bd-events]');
  const filters = document.querySelector('[data-bd-roles]');
  if (!list || !filters) {
    return;
  }
  const render = (role) => {
    list.innerHTML = builderDay.hackathons.filter((h) => role === 'All' || h.role === role).map((h) => `
      <li data-role="${esc(h.role)}">
        <p class="bd-role">${esc(h.role)} ${tag(h)}</p>
        <div><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>
        <p>${esc(h.date)}<br />${esc(h.place)}</p>
        ${safe(h.url) ? `<a class="bd-link" href="${esc(h.url)}" target="_blank" rel="noopener noreferrer">See the hackathon</a>` : '<span></span>'}
      </li>`).join('') || '<li><p>Nothing listed here yet.</p></li>';
  };
  filters.addEventListener('change', (e) => render(e.target.value));
  render('All');
};

const initProjects = () => {
  const grid = document.querySelector('[data-bd-projects]');
  const filters = document.querySelector('[data-bd-tracks]');
  if (!grid || !filters) {
    return;
  }
  const tracks = ['All', ...new Set(builderDay.projects.map((p) => p.track))];
  filters.innerHTML = '<legend>Show track</legend>' + tracks.map((t, i) => `<label><input type="radio" name="track" value="${esc(t)}"${i ? '' : ' checked'} /><span>${esc(t)}</span></label>`).join('');
  const render = (track) => {
    grid.innerHTML = builderDay.projects.filter((p) => track === 'All' || p.track === track).map((p) => `
      <article>
        <div class="bd-window" aria-hidden="true"><i></i><i></i><i></i><b>${esc(p.name.slice(0, 1))}</b></div>
        <h3>${esc(p.name)} ${tag(p)}</h3>
        <p>${esc(p.text)}</p>
        <p class="bd-stack">${esc(p.stack)}</p>
      </article>`).join('');
  };
  filters.addEventListener('change', (e) => render(e.target.value));
  render('All');
};

const initJudge = () => {
  const box = document.querySelector('[data-bd-judge]');
  if (!box) {
    return;
  }
  const inputs = [...box.querySelectorAll('input')];
  const render = () => {
    const total = inputs.reduce((sum, i) => sum + Number(i.value), 0);
    inputs.forEach((i) => {
      i.closest('label').querySelector('output').textContent = i.value;
    });
    box.querySelector('[data-bd-total]').textContent = String(total);
    box.querySelector('[data-bd-meter]').style.setProperty('--score', `${(total / 40) * 100}%`);
    const weakest = inputs.reduce((a, b) => (Number(b.value) < Number(a.value) ? b : a));
    box.querySelector('[data-bd-tip]').textContent = total === 40 ? 'Full marks from yourself. Now ask a stranger to try it.' : `Work on this next: ${weakest.dataset.tip}`;
  };
  box.addEventListener('input', render);
  render();
};

const initPodium = () => {
  const podium = document.querySelector('[data-bd-podium]');
  if (!podium) {
    return;
  }
  builderDay.winners.forEach((w) => {
    const slot = podium.querySelector(`[data-place="${Number(w.place)}"] p`);
    if (slot) {
      slot.innerHTML = `<strong>${esc(w.team)}</strong>${esc(w.project)}`;
    }
  });
  if (still() || !('IntersectionObserver' in window)) {
    podium.classList.add('is-up');
    return;
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      podium.classList.add('is-up');
      observer.disconnect();
    }
  }, { threshold: 0.35 });
  observer.observe(podium);
};

export const initBuildersDay = () => {
  initNext();
  initClock();
  initHackathons();
  initProjects();
  initJudge();
  initPodium();
};
