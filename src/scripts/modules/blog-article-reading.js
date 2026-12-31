const main = document.querySelector('.blog-article-main');
const content = main?.querySelector('.blog-article__content');

if (main && content) {
  const prose = content.querySelector('.blog-prose');
  const bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);

  if (prose) {
    const sizes = [
      { label: 'Default', value: '1.1875rem' },
      { label: 'Large', value: '1.3125rem' },
      { label: 'Larger', value: '1.5rem' }
    ];
    const tools = document.createElement('div');
    const status = document.createElement('span');
    tools.className = 'read-tools';
    tools.setAttribute('role', 'group');
    tools.setAttribute('aria-label', 'Text size');
    tools.append('Text size');
    status.className = 'read-tools__status';
    status.setAttribute('role', 'status');

    const setSize = (index) => {
      main.style.setProperty('--read', sizes[index].value);
      tools.querySelectorAll('button').forEach((button, buttonIndex) => {
        button.setAttribute('aria-pressed', String(buttonIndex === index));
      });
    };

    sizes.forEach(({ label }, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = `A${'+'.repeat(index)}`;
      button.setAttribute('aria-label', `${label} text`);
      button.addEventListener('click', () => {
        setSize(index);
        try {
          window.localStorage.setItem('hu-read-size', String(index));
          status.textContent = '';
        } catch (error) {
          console.warn('Could not save the article text size preference.', error);
          status.textContent = 'Text size could not be saved on this device.';
        }
      });
      tools.append(button);
    });
    tools.append(status);
    prose.before(tools);

    let saved = 0;
    try {
      const stored = window.localStorage.getItem('hu-read-size');
      if (stored !== null) {
        if (['0', '1', '2'].includes(stored)) {
          saved = Number(stored);
        } else {
          console.warn('Invalid saved article text size preference:', stored);
          status.textContent = 'Saved text size was invalid; using the default.';
        }
      }
    } catch (error) {
      console.warn('Could not read the article text size preference.', error);
      status.textContent = 'Saved text size is unavailable on this device.';
    }
    setSize(saved);

    const photos = [
      ['0621', 'Builders working together on their laptops'],
      ['1508', 'Two participants smiling at their computers'],
      ['0513', 'Participants at the OpenBuild Week memory wall']
    ];
    [...prose.querySelectorAll('h2')]
      .filter((_, index) => index % 2 === 1)
      .slice(0, photos.length)
      .forEach((heading, index) => {
        const [file, description] = photos[index];
        const figure = document.createElement('figure');
        const image = document.createElement('img');
        const caption = document.createElement('figcaption');
        const label = document.createElement('span');
        figure.className = 'read-photo';
        image.src = `../../images/gallery-optimized/2SP0${file}.jpg`;
        image.alt = description;
        image.loading = 'lazy';
        image.decoding = 'async';
        label.textContent = 'From the community';
        caption.append(label, description);
        figure.append(image, caption);
        heading.before(figure);
      });

    const tags = content.querySelector('.blog-article__header .blog-article__tags');
    if (tags) prose.after(tags.cloneNode(true));
  }

  const network = () => {
    const box = document.createElement('div');
    box.className = 'read-net';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `<svg viewBox="0 0 250 140">
      <path d="M35 40L95 90L160 35L215 95M35 40L160 35M95 90L215 95"/>
      <g transform="translate(35 40)"><g class="node" style="animation-delay:0s"><circle r="17"/><text y="33">Dev</text></g></g>
      <g transform="translate(95 90)"><g class="node" style="animation-delay:-1s"><circle r="17"/><text y="33">Design</text></g></g>
      <g transform="translate(160 35)"><g class="node" style="animation-delay:-2s"><circle r="17"/><text y="33">Mentor</text></g></g>
      <g transform="translate(215 95)"><g class="node" style="animation-delay:-3s"><circle r="17"/><text y="33">Founder</text></g></g>
    </svg><p>Build together.</p>`;
    return box;
  };
  main.querySelector('.blog-toc')?.append(network());
  content.querySelector('.blog-author')?.before(network());

  const headings = prose ? [...prose.querySelectorAll('h2[id], h3[id]')] : [];
  const links = [...main.querySelectorAll('.blog-toc__list a')];
  const motion = 'IntersectionObserver' in window
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const images = motion ? main.querySelectorAll('.read-photo img, .blog-article__cover img') : [];

  if (motion) {
    main.classList.add('motion');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    main.querySelectorAll('.blog-prose h2, .read-photo, .blog-author, .blog-related .card')
      .forEach((element) => {
        element.classList.add('rv');
        observer.observe(element);
      });
  }

  const update = () => {
    const box = content.getBoundingClientRect();
    const done = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
    bar.style.transform = `scaleX(${done})`;

    const current = headings.filter((heading) => heading.getBoundingClientRect().top < window.innerHeight * 0.3).pop();
    links.forEach((link) => {
      if (current && link.getAttribute('href') === `#${current.id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      images.forEach((image) => {
        const rect = image.parentElement.getBoundingClientRect();
        image.style.translate = `0 ${(rect.top + rect.height / 2 - window.innerHeight / 2) * -0.05}px`;
      });
    }
  };

  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
}
