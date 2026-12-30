const root = document.querySelector('.about-page .ab');

if (root && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('motion');

  const title = root.querySelector('h1');
  let n = 0;
  const split = (node) => [...node.childNodes].forEach((child) => {
    if (child.nodeType !== 3) return split(child);
    child.replaceWith(...child.textContent.split(/(\s+)/).map((word) => {
      if (!word.trim()) return word;
      const span = document.createElement('span');
      span.className = 'word';
      span.style.animationDelay = `${n++ * 70}ms`;
      span.textContent = word;
      return span;
    }));
  });
  split(title);

  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    io.unobserve(entry.target);
  }), { threshold: 0.15 });
  root.querySelectorAll('section:not(.ab-hero) h2, .ab-grid li, .ab-chips li, .ab-photos img').forEach((el) => {
    el.classList.add('rv');
    el.style.transitionDelay = `${([...el.parentNode.children].indexOf(el) % 4) * 90}ms`;
    io.observe(el);
  });

  const band = root.querySelector('.ab-band__track');
  const line = root.querySelector('.ab-ink ol');
  const photos = root.querySelectorAll('.ab-photos img');
  let queued = false;
  const update = () => {
    queued = false;
    const vh = innerHeight;
    const b = band.parentNode.getBoundingClientRect();
    band.style.translate = `${(b.top - vh) * 0.35}px 0`;
    const l = line.getBoundingClientRect();
    line.style.setProperty('--fill', Math.min(1, Math.max(0, (vh * 0.8 - l.top) / l.height)));
    photos.forEach((img, i) => {
      const r = img.parentNode.getBoundingClientRect();
      img.style.translate = innerWidth > 767 ? `0 ${(r.top + r.height / 2 - vh / 2) * (i % 3 === 1 ? 0.07 : -0.03)}px` : 'none';
    });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}
