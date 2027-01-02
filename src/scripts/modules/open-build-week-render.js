import { obw2026 } from '../data/obw-2026-data.js';
import { initObwInline } from './open-build-week-inline.js';
import { initObwShow } from './open-build-week-show.js';
import {
  renderChampions, renderFilm, renderPartners, renderPeople, renderProjects,
  renderResources, renderRoadshow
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
  document.querySelectorAll(`[data-obx-fact="${name}"]`).forEach((el) => { el.textContent = String(count); });
});
document.querySelector('[data-obw-youtube]').href = obw2026.youtubeChannelUrl;

initObwShow();

obw2026.structuredData.forEach((schema) => {
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
});

initObwInline();
import('../main.js');
