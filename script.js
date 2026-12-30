(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#nav-links');
  const close = () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.querySelector('.sr-only').textContent = 'Abrir menu'; };
  toggle.addEventListener('click', () => {
    const expanded = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.querySelector('.sr-only').textContent = expanded ? 'Fechar menu' : 'Abrir menu';
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.classList.contains('open')) { close(); toggle.focus(); } });
  const buttons = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.project-card')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    buttons.forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
    cards.forEach(card => { card.hidden = category !== 'all' && !card.dataset.category.split(' ').includes(category); });
  }));
  if ('IntersectionObserver' in window) {
    const links = [...menu.querySelectorAll('a[href^="#"]')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        links.forEach(link => { const active = link.hash === '#' + entry.target.id; link.classList.toggle('active', active); if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
      }
    }, { rootMargin: '-18% 0px -50% 0px', threshold: 0 });
    links.forEach(link => { const section = document.querySelector(link.hash); if (section) observer.observe(section); });
  }
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
