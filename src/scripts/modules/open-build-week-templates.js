const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

export const sortedStops = (data) => [
  ...data.campusStops.filter((stop) => !stop.isFinale).sort((a, b) => a.dateISO.localeCompare(b.dateISO)),
  ...data.campusStops.filter((stop) => stop.isFinale)
];

export const stopContent = (stop, data) => {
  const title = `<time datetime="${escape(stop.dateISO)}">${escape(stop.date)}</time><h3>${escape(stop.fullName)}</h3>`;
  if (stop.isFinale && data.finaleStatus === 'unconfirmed') return title;

  const resourceLink = (url, label) => url
    ? `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
    : `<span>${label} unavailable</span>`;
  const extraLinks = (stop.extraLinks || []).map((link) =>
    `<a href="${escape(link.url)}"${link.url.startsWith('#') ? '' : ' target="_blank" rel="noopener noreferrer"'}>${escape(link.label)}</a>`
  ).join('');
  return `${title}<p>${escape(stop.format)}</p><div class="obw-stop-details">${stop.detailsHtml}</div>
    <div class="obw-stop-links">${resourceLink(stop.galleryUrl, 'View Event Gallery')}${resourceLink(stop.certificateUrl, 'Certificates')}${extraLinks}</div>`;
};

export const renderRoadshow = (data) => sortedStops(data).map((stop, index) => `
  <details class="obw-commit"${index === 0 ? ' open' : ''}>
    <summary><time datetime="${escape(stop.dateISO)}">${escape(stop.date)}</time><span>${escape(stop.fullName)}</span></summary>
    <div class="obw-commit__content">${stopContent(stop, data)}</div>
  </details>`).join('');

export const renderPeople = (people) => people.map((person) => `
  <article class="obw-person">
    <img src="${escape(person.image)}" alt="${escape(person.imageAlt)}" width="800" height="800" loading="lazy" decoding="async" />
    <div class="obw-person__details"><h4>${escape(person.name)}</h4><p>${escape(person.role)}</p>
      ${person.dateHtml ? `<p class="obw-person__date">${person.dateHtml}</p>` : ''}
      ${person.socials.filter((link) => link.icon === 'linkedin').map((link) =>
    `<a href="${escape(link.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(link.label)}">LinkedIn ↗</a>`
  ).join('')}
    </div>
  </article>`).join('');

export const renderChampions = (champions) => champions.map((person) => `
  <article class="obw-person obw-champion">
    <img src="${escape(person.image)}" alt="${escape(person.imageAlt)}" width="800" height="800" loading="lazy" decoding="async" />
    <div class="obw-person__details"><h3>${escape(person.name)}</h3><p>${escape(person.role)}</p></div>
  </article>`).join('');

export const renderPartners = (partners) => Object.entries(partners)
  .filter(([group]) => group !== 'all')
  .map(([, group]) => {
    const type = group[0].type;
    const entries = [...partners.all.filter((partner) => partner.type === type), ...group];
    const unique = [...new Map(entries.map((partner) => [partner.name, partner])).values()];
    return `<section class="obw-partner-row"><h3>${escape(type)}s</h3><ul>${unique.map((partner) => `<li>
      ${partner.imageVerified === false
    ? '<span class="obw-partner-row__missing-logo">Logo unconfirmed</span>'
    : `<img src="${escape(partner.image)}" alt="" width="160" height="64" loading="lazy" decoding="async" />`}
      <span>${escape(partner.name)}</span></li>`).join('')}</ul></section>`;
  }).join('');

export const renderResources = (resources) => resources
  .filter((resource) => resource.verifiedDestination && resource.href)
  .map((resource, index) => `<li><span class="obw-resource-number">${String(index + 1).padStart(2, '0')}</span>
    <div><p class="obw-label">${escape(resource.type)}</p>
      <h3><a href="${escape(resource.href)}">${escape(resource.name)} ↗</a></h3>
      <p>${escape(resource.description)}</p></div></li>`).join('');

export const renderFilm = (moments) => [moments.slice(0, 3), moments.slice(3)].map((row, index) => {
  const figures = (duplicate) => row.map((moment) => `<figure>
    <img src="${escape(moment.image)}" alt="${duplicate ? '' : escape(moment.alt)}" width="1400" height="875" loading="lazy" decoding="async" />
    <figcaption>${escape(moment.caption)}</figcaption></figure>`).join('');
  return `<div class="obw-film${index ? ' obw-film--reverse' : ''}" tabindex="0" aria-label="Photo wall row ${index + 1}">
    <div class="obw-film__track"><div class="obw-film__group">${figures(false)}</div>
      <div class="obw-film__group" aria-hidden="true">${figures(true)}</div></div></div>`;
}).join('');

export const renderProjects = (projects) => projects.map((project) => `
  <article class="obw-project${project.placeholder ? '' : ' obw-project--ready'}">
    <div class="obw-project__image">
      ${project.image
    ? `<img src="${escape(project.image)}" alt="${escape(project.name)} screenshot" width="800" height="500" loading="lazy" decoding="async" />`
    : '<span>[ project screenshot ]</span>'}
    </div>
    <div class="obw-project__body">
      ${project.placeholder ? '<span class="obw-project__stamp">Coming soon</span>' : ''}
      <h3>${escape(project.name)}</h3>
      <p class="obw-project__about">${escape(project.about)}</p>
      <p>${escape(project.team)} &middot; ${escape(project.campus)}</p>
      <p>${escape(project.stack)}</p>
      ${project.repo || project.demo ? `<div class="obw-project__links">
        ${project.repo ? `<a href="${escape(project.repo)}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : ''}
        ${project.demo ? `<a href="${escape(project.demo)}" target="_blank" rel="noopener noreferrer">Demo ↗</a>` : ''}
      </div>` : ''}
    </div>
  </article>`).join('');
