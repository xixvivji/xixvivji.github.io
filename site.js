(() => {
  const filters = document.querySelector('.filters');
  if (!filters) return;
  const cards = [...document.querySelectorAll('.other[data-category]')];
  const status = document.querySelector('#filter-status');
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const category = button.dataset.filter;
    filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    cards.forEach(card => {
      card.hidden = category !== 'all' && !card.dataset.category.split(' ').includes(category);
      if (!card.hidden) visible++;
    });
    status.textContent = `${button.textContent} 프로젝트 ${visible}개`;
  });
})();
