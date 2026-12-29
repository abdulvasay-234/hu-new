import { createObserver } from './intersection-observer.js';
import { prefersReducedMotion } from '../utils/media-query.js';
import { experiencesData } from '../data/experiences-data.js';
import { getSiteRootPath, toSiteHref } from '../utils/site-path.js';

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const renderExperienceRow = (experience, index, rootPath) => `
  <article class="home-experience${experience.isFlagship ? ' home-experience--flagship' : ''}" aria-labelledby="${escapeHtml(experience.slug)}-title">
    <div class="home-experience__copy">
      <p class="home-experience__number"><span>${String(index + 1).padStart(2, '0')}</span> ${escapeHtml(experience.category)}</p>
      <h3 id="${escapeHtml(experience.slug)}-title">${escapeHtml(experience.title)}</h3>
      <p class="home-copy">${escapeHtml(experience.description)}</p>
      ${experience.href ? `<a href="${escapeHtml(toSiteHref(experience.href, { rootPath }))}">${escapeHtml(experience.ctaLabel)} <span aria-hidden="true">↗</span></a>` : ''}
    </div>
    <figure class="home-experience__photo">
      <div class="home-experience__image-frame"><img src="${escapeHtml(toSiteHref(experience.image, { rootPath }))}" alt="${escapeHtml(experience.imageAlt)}" width="1400" height="875" loading="lazy" decoding="async" /></div>
      <figcaption>A community moment.</figcaption>
    </figure>
  </article>
`;

const initPhotoStrip = (section) => {
  const strip = section.querySelector('.home-photo-strip');
  if (!strip) return;

  const track = strip.querySelector('[data-photo-strip-track]');
  const reel = strip.querySelector('.home-photo-strip__reel');
  const group = strip.querySelector('.home-photo-strip__group');
  const button = strip.querySelector('[data-photo-strip-pause]');
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  duplicate.querySelectorAll('img').forEach((image) => { image.alt = ''; });
  reel.append(duplicate);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  const update = () => {
    strip.classList.toggle('is-animated', !reducedMotion.matches);
    strip.classList.toggle('is-paused', paused);
    button.hidden = reducedMotion.matches;
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Resume auto-scroll' : 'Pause auto-scroll';
  };
  const pause = () => {
    if (paused || reducedMotion.matches) return;
    paused = true;
    update();
  };
  button.addEventListener('click', () => {
    paused = !paused;
    if (!paused) track.scrollLeft = 0;
    update();
  });
  track.addEventListener('pointerdown', pause);
  track.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) pause();
  }, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) pause();
  });
  reducedMotion.addEventListener('change', update);
  update();
};

export const initExperiences = () => {
  const section = document.querySelector('[data-experiences-section]');
  const rootPath = getSiteRootPath();

  if (!section) {
    return;
  }

  const gridTarget = section.querySelector('[data-experience-grid]');
  const visibleExperiences = experiencesData.filter((experience) => experience.showOnHomepage !== false);

  if (gridTarget) {
    gridTarget.innerHTML = visibleExperiences
      .map((experience, index) => renderExperienceRow(experience, index, rootPath))
      .join('');
  }

  initPhotoStrip(section);

  const revealSection = () => {
    section.classList.add('is-visible');
  };

  if (prefersReducedMotion()) {
    revealSection();
    return;
  }

  const observer = createObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      revealSection();
      instance.unobserve(entry.target);
    });
  }, {
    // Keep threshold low so long sections still reveal on shorter viewports.
    threshold: 0.05,
    rootMargin: '0px 0px -8% 0px'
  });

  if (!observer) {
    revealSection();
    return;
  }

  observer.observe(section);

  // Safety net: if already in view when initialized, reveal immediately.
  const sectionRect = section.getBoundingClientRect();
  if (sectionRect.top < window.innerHeight && sectionRect.bottom > 0) {
    revealSection();
  }

  // Final fallback for environments where intersection callbacks may not fire reliably.
  window.setTimeout(revealSection, 900);
};