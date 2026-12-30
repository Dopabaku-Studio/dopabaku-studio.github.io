(() => {
  const root = document.querySelector('.feature');
  if (!root) return;
  const cards = [...root.querySelectorAll('[data-feature]')];
  const dots = root.querySelector('.feature-dots');
  let active = 0;
  const buttons = cards.map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', card.querySelector('strong').textContent);
    button.addEventListener('click', () => show(index));
    dots.append(button);
    return button;
  });
  function show(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      card.classList.remove('is-active','is-prev','is-next');
      card.classList.add(i === active ? 'is-active' :
        i === (active + cards.length - 1) % cards.length ? 'is-prev' : 'is-next');
      card.setAttribute('aria-hidden', String(i !== active));
      buttons[i].setAttribute('aria-current', String(i === active));
    });
  }
  root.querySelector('[data-prev]').addEventListener('click', () => show(active - 1));
  root.querySelector('[data-next]').addEventListener('click', () => show(active + 1));
  show(0);
})();
