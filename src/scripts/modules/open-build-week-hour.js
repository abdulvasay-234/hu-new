export const initObwHour = () => {
  const hour = document.querySelector('.ob-hour');
  if (!hour) return;

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = hour.querySelector('[data-ob-clock]');
  const bar = hour.querySelector('[data-ob-bar]');
  const steps = [...hour.querySelectorAll('.ob-steps li')];
  const parts = [...hour.querySelectorAll('[data-at]')];
  const format = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const draw = () => {
    const r = hour.getBoundingClientRect();
    const p = calm ? 1 : Math.max(0, Math.min(1, -r.top / (r.height - window.innerHeight || 1)));
    const step = Math.min(5, Math.floor(p * 5.3) + 1);
    clock.textContent = format(Math.round(3600 * (1 - p)));
    bar.style.transform = `scaleX(${p})`;
    steps.forEach((li, i) => li.classList.toggle('on', i === step - 1));
    parts.forEach((el) => el.classList.toggle('in', Number(el.dataset.at) <= step));
  };

  let busy = false;
  window.addEventListener('scroll', () => {
    if (busy) return;
    busy = true;
    requestAnimationFrame(() => { draw(); busy = false; });
  }, { passive: true });
  window.addEventListener('resize', draw);
  draw();

  const timer = document.querySelector('[data-ob-timer]');
  const start = document.querySelector('[data-ob-start]');
  const reset = document.querySelector('[data-ob-reset]');
  if (!timer || !start || !reset) return;
  let left = 3600000;
  let end = 0;
  let id = 0;
  const show = () => { timer.textContent = format(Math.ceil(left / 1000)); };
  const stop = (label) => {
    clearInterval(id);
    id = 0;
    start.textContent = label;
  };
  start.addEventListener('click', () => {
    if (id) {
      left = Math.max(0, end - Date.now());
      stop('Resume');
      return;
    }
    if (left <= 0) left = 3600000;
    end = Date.now() + left;
    start.textContent = 'Pause';
    id = setInterval(() => {
      left = Math.max(0, end - Date.now());
      show();
      if (!left) stop('Start again');
    }, 250);
  });
  reset.addEventListener('click', () => {
    left = 3600000;
    stop('Start my hour');
    show();
  });
};
