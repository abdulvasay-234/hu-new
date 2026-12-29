import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const file = new URL('../openbuildweek/index.html', import.meta.url);
const vite = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false }
});

try {
  const { obw2026 } = await vite.ssrLoadModule('/src/scripts/data/obw-2026-data.js');
  const templates = await vite.ssrLoadModule('/src/scripts/modules/open-build-week-templates.js');
  const slots = {
    roadshow: templates.renderRoadshow(obw2026),
    film: templates.renderFilm(obw2026.moments),
    speakers: templates.renderPeople(obw2026.speakers),
    mentors: templates.renderPeople(obw2026.mentors),
    champions: templates.renderChampions(obw2026.champions),
    resources: templates.renderResources(obw2026.resources),
    partners: templates.renderPartners(obw2026.partners),
    projects: templates.renderProjects(obw2026.projects)
  };
  const facts = {
    campuses: obw2026.campusStops.filter((stop) => !stop.isFinale).length,
    speakers: obw2026.speakers.length,
    mentors: obw2026.mentors.length
  };
  const previous = await readFile(file, 'utf8');
  let html = previous;
  for (const [name, markup] of Object.entries(slots)) {
    const start = `<!-- obw:${name}:start -->`;
    const end = `<!-- obw:${name}:end -->`;
    const first = html.indexOf(start);
    const last = html.indexOf(end);
    if (first < 0 || last < first || html.indexOf(start, first + start.length) !== -1) {
      throw new Error(`Missing or duplicate OBW slot markers: ${name}`);
    }
    html = `${html.slice(0, first + start.length)}\n${markup.replace(/[ \t]+$/gm, '')}\n${html.slice(last)}`;
  }
  for (const [name, count] of Object.entries(facts)) {
    const pattern = new RegExp(`(<b data-obw-fact="${name}">)[^<]*(</b>)`);
    if (!pattern.test(html)) throw new Error(`Missing OBW fact: ${name}`);
    html = html.replace(pattern, `$1${count}$2`);
  }
  if (html !== previous) await writeFile(file, html);
  console.log('Generated accessible OpenBuild Week content from data.');
} finally {
  await vite.close();
}
