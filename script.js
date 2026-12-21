(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          current.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add('visible'));

  const search = document.getElementById('search');
  const category = document.getElementById('category');
  const cards = [...document.querySelectorAll('.vacancy')];
  const empty = document.getElementById('empty');
  function filter() {
    const query = (search?.value || '').trim().toLocaleLowerCase('ru');
    const selected = category?.value || 'all';
    let count = 0;
    cards.forEach(card => {
      const textMatch = (card.dataset.search + ' ' + card.textContent).toLocaleLowerCase('ru').includes(query);
      const categoryMatch = selected === 'all' || card.dataset.category === selected;
      card.hidden = !(textMatch && categoryMatch);
      if (!card.hidden) count++;
    });
    if (empty) empty.hidden = count > 0;
  }
  search?.addEventListener('input', filter);
  category?.addEventListener('change', filter);

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const toast = document.getElementById('toast');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const requests = JSON.parse(localStorage.getItem('sostav_demo_requests') || '[]');
      requests.push({ ...data, createdAt: new Date().toISOString() });
      localStorage.setItem('sostav_demo_requests', JSON.stringify(requests));
      status.textContent = 'Обращение сохранено в демонстрационной версии. Для реального приёма заявок подключите сервер.';
      toast.textContent = 'Данные сохранены в этом браузере';
      toast.classList.add('show');
      window.setTimeout(() => toast.classList.remove('show'), 3200);
      form.reset();
    } catch {
      status.textContent = 'Не удалось сохранить обращение в браузере. Попробуйте ещё раз.';
    }
  });
})();