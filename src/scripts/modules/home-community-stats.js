import { communityStats } from '../data/community-stats.js';
import { initCounter } from './counter.js';

export const initHomeCommunityStats = () => {
  const section = document.querySelector('[data-home-community-stats]');
  const grid = section?.querySelector('[data-community-stats]');

  if (!grid) return;

  const list = document.createElement('ul');
  list.className = 'home-numbers__list';
  communityStats.forEach((stat) => {
    const item = document.createElement('li');
    item.className = 'home-numbers__item';

    const value = document.createElement('strong');
    value.dataset.counterTarget = String(stat.value);
    value.dataset.counterSuffix = stat.suffix;
    value.dataset.counterDuration = String(stat.duration);
    value.textContent = `${stat.value}${stat.suffix}`;

    const label = document.createElement('span');
    label.textContent = stat.label;
    item.append(value, label);
    list.append(item);
  });
  grid.replaceChildren(list);
  initCounter(grid);
};
