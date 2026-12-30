const root = document.querySelector('.blogs-page .blogs-main');

if (root && 'IntersectionObserver' in window && 'MutationObserver' in window
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cards = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      cards.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  const observeCard = (card) => {
    if (!(card instanceof Element) || !card.matches('.blog-grid-card, .blog-featured-card')
      || !root.contains(card) || card.classList.contains('rv')) return;
    card.classList.add('rv');
    cards.observe(card);
  };

  const slots = root.querySelectorAll('[data-blog-featured], [data-blog-grid]');
  const mutations = new MutationObserver((records) => {
    records.forEach((record) => {
      record.removedNodes.forEach((node) => {
        if (node instanceof Element) cards.unobserve(node);
      });
      record.addedNodes.forEach(observeCard);
    });
  });

  slots.forEach((slot) => {
    slot.querySelectorAll('.blog-grid-card, .blog-featured-card').forEach(observeCard);
    mutations.observe(slot, { childList: true });
  });

  const band = root.querySelector('.bs-band span');
  let queued = false;
  const update = () => {
    queued = false;
    band.style.translate = `${(band.parentNode.getBoundingClientRect().top - window.innerHeight) * 0.3}px 0`;
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  root.classList.add('motion');
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
}
