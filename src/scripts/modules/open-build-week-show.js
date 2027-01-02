export const initObwShow = () => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const terminal = document.querySelector('[data-obx-terminal]');
  const send = document.querySelector('[data-obx-send]');
  const status = document.querySelector('[data-obx-status]');
  const road = document.querySelector('.obx-road');

  if (terminal && send && status) {
    const hero = terminal.closest('.obx-hero');
    send.addEventListener('click', () => {
      status.textContent = '60 minutes sent. Demo only, no money moves.';
      if (!calm && hero) {
        const heroRect = hero.getBoundingClientRect();
        const buttonRect = send.getBoundingClientRect();
        for (let index = 0; index < 28; index += 1) {
          const angle = (Math.PI * 2 * index) / 28;
          const far = 160 + Math.random() * 260;
          const spark = document.createElement('span');
          spark.className = 'obx-spark';
          spark.textContent = '$';
          spark.style.cssText = `left:${buttonRect.left - heroRect.left + buttonRect.width / 2}px;top:${buttonRect.top - heroRect.top}px;--x:${Math.cos(angle) * far}px;--y:${Math.sin(angle) * far}px`;
          hero.append(spark);
          window.setTimeout(() => spark.remove(), 1100);
        }
      }
      if (road) {
        window.setTimeout(() => road.scrollIntoView({
          behavior: calm ? 'instant' : 'smooth',
          block: 'start'
        }), calm ? 0 : 900);
      }
    });

    if (hero && !calm && window.matchMedia('(hover: hover) and (min-width: 861px)').matches) {
      hero.addEventListener('pointermove', (event) => {
        terminal.style.setProperty('--ry', `${(event.clientX / window.innerWidth - 0.7) * 24}deg`);
        terminal.style.setProperty('--rx', `${(0.5 - event.clientY / window.innerHeight) * 16}deg`);
      });
    }
  }

  if (!road) return;

  const clamp = (value) => Math.max(0, Math.min(1, value));
  const track = road.querySelector('.obx-stations');
  const stations = [...road.querySelectorAll('.obx-station')];
  const coin = road.querySelector('.obx-coin');
  const asphalt = road.querySelector('.obx-asphalt');
  const count = road.querySelector('[data-obx-count]');
  const drive = road.querySelector('.obx-drive');
  const paper = document.querySelector('.obx-paper');

  if (!track || !stations.length || !coin || !asphalt || !count || !drive) return;

  let distance = 0;
  const draw = () => {
    if (calm) {
      stations.forEach((station) => station.classList.add('on'));
      count.textContent = `${stations.length} stops`;
      return;
    }

    const progress = distance
      ? clamp(((Number.parseFloat(road.style.getPropertyValue('--obx-top')) || 0)
        - road.getBoundingClientRect().top) / distance)
      : 0;
    const x = progress * distance;
    const step = stations.length > 1 ? distance / (stations.length - 1) : 0;
    const at = step ? Math.min(stations.length - 1, Math.floor(x / step + 0.45)) : 0;

    track.style.transform = `translateX(${-x}px)`;
    coin.style.setProperty('--spin', `${(x / 42) * 57.3}deg`);
    asphalt.style.setProperty('--road', `${-x}px`);
    count.textContent = `Stop ${at + 1} of ${stations.length}`;
    stations.forEach((station, index) => station.classList.toggle('on', index <= at));

    if (paper) {
      const top = paper.parentElement.getBoundingClientRect().top;
      const printed = clamp((window.innerHeight - top) / (window.innerHeight * 0.55));
      paper.style.setProperty('--printed', `${printed * 100}%`);
    }
  };

  const header = document.querySelector('.site-header');
  const size = () => {
    const headerHeight = header && ['fixed', 'sticky'].includes(getComputedStyle(header).position)
      ? header.offsetHeight
      : 0;
    road.style.setProperty('--obx-top', `${headerHeight}px`);
    road.style.scrollMarginTop = `${headerHeight}px`;
    distance = stations[stations.length - 1].offsetLeft - stations[0].offsetLeft;
    road.style.height = calm ? '' : `${Math.max(0, distance) + drive.offsetHeight}px`;
    draw();
  };

  stations.forEach((station) => station.addEventListener('focusin', () => {
    if (calm) return;
    drive.scrollLeft = 0;
    window.scrollTo(0, road.offsetTop + station.offsetLeft - stations[0].offsetLeft
      - (Number.parseFloat(road.style.getPropertyValue('--obx-top')) || 0));
  }));

  let busy = false;
  window.addEventListener('scroll', () => {
    if (busy) return;
    busy = true;
    window.requestAnimationFrame(() => {
      draw();
      busy = false;
    });
  }, { passive: true });
  window.addEventListener('resize', size);
  document.fonts?.ready.then(size);
  size();
};
