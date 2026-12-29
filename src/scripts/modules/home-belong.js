export const initHomeBelong = () => {
  const section = document.querySelector('[data-home-belong]');
  const response = section?.querySelector('#belong-response');
  const buttons = section?.querySelectorAll('[data-belong-description]');

  if (!response || !buttons) {
    return;
  }

  const showDescription = (button) => {
    response.textContent = button.dataset.belongDescription;
    buttons.forEach((item) => item.toggleAttribute('data-active', item === button));
  };

  buttons.forEach((button) => {
    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') {
        showDescription(button);
      }
    });
    button.addEventListener('focus', () => showDescription(button));
    button.addEventListener('click', () => showDescription(button));
  });
};
