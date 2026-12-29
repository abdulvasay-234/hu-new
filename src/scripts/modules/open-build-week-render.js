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
const selectStop = (index) => {
  commits.forEach((commit, i) => { commit.open = i === index; });
  panel.innerHTML = stopContent(stops[index], obw2026);
};
commits.forEach((commit, index) => {
  commit.querySelector('summary').addEventListener('click', (event) => {
    event.preventDefault();
    selectStop(index);
  });
});
selectStop(0);
panel.hidden = false;
roadshow.classList.add('obw-roadshow--enhanced');

obw2026.structuredData.forEach((schema) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
});

initObwInline();
import('../main.js');
