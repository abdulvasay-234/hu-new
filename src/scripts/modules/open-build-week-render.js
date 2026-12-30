import { obw2026 } from '../data/obw-2026-data.js';
import { initObwInline } from './open-build-week-inline.js';
import {
  renderChampions, renderFilm, renderPartners, renderPeople, renderProjects,
  renderResources, renderRoadshow, sortedStops, stopContent
} from './open-build-week-templates.js';

const slots = {
  roadshow: renderRoadshow(obw2026),
  film: renderFilm(obw2026.moments),
  speakers: renderPeople(obw2026.speakers),
  mentors: renderPeople(obw2026.mentors),
  champions: renderChampions(obw2026.champions),
  resources: renderResources(obw2026.resources),
  partners: renderPartners(obw2026.partners),
  projects: renderProjects(obw2026.projects)
};

Object.entries(slots).forEach(([name, markup]) => {
  document.querySelector(`[data-obw-slot="${name}"]`).innerHTML = markup;
});

const facts = {
  campuses: obw2026.campusStops.filter((stop) => !stop.isFinale).length,
  speakers: obw2026.speakers.length,
  mentors: obw2026.mentors.length
};
Object.entries(facts).forEach(([name, count]) => {
  document.querySelector(`[data-obw-fact="${name}"]`).textContent = String(count);
});
document.querySelector('[data-obw-youtube]').href = obw2026.youtubeChannelUrl;

const stops = sortedStops(obw2026);
const roadshow = document.querySelector('[data-obw-roadshow]');
const panel = document.querySelector('[data-obw-panel]');
const commits = [...roadshow.querySelectorAll('.obw-commit')];
const roadshowSection = roadshow.closest('.obw-editorial-roadshow');
let selectedStop = -1;
let changeTimer = 0;
const selectStop = (index) => {
  if (index === selectedStop) return;
  selectedStop = index;
  commits.forEach((commit, i) => { commit.open = i === index; });
  commits.forEach((commit, i) => {
    commit.classList.toggle('is-past', i < index);
  });
  panel.classList.add('is-changing');
  window.clearTimeout(changeTimer);
  panel.innerHTML = stopContent(stops[index], obw2026);
  changeTimer = window.setTimeout(() => panel.classList.remove('is-changing'), 90);
};
commits.forEach((commit, index) => {
  commit.querySelector('summary').addEventListener('click', (event) => {
    event.preventDefault();
    selectStop(index);
  });
});
const updateRoadshowScroll = () => {
  if (!roadshowSection || !stops.length) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    selectStop(0);
    return;
  }
  const rect = roadshowSection.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight || 1)));
  const index = Math.min(stops.length - 1, Math.floor(progress * stops.length));
  selectStop(index);
};
let roadshowFrame = 0;
window.addEventListener('scroll', () => {
  if (roadshowFrame) return;
  roadshowFrame = window.requestAnimationFrame(() => {
    roadshowFrame = 0;
    updateRoadshowScroll();
  });
}, { passive: true });
window.addEventListener('resize', updateRoadshowScroll);
selectStop(0);
panel.hidden = false;
roadshow.classList.add('obw-roadshow--enhanced');
updateRoadshowScroll();

obw2026.structuredData.forEach((schema) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
});

initObwInline();
import('../main.js');
