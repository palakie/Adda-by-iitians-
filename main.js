(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const todayRow = document.querySelector(`.hours-row[data-day="${new Date().getDay()}"]`);
  if (todayRow) {
    todayRow.classList.add('is-today');
    todayRow.setAttribute('aria-current', 'date');
  }

  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }));
  }

  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.textContent = '✳';
    document.body.appendChild(cursor);
    window.addEventListener('mousemove', event => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%) rotate(${(event.clientX + event.clientY) % 30}deg)`;
    }, { passive: true });
    document.querySelectorAll('a, button').forEach(el => el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering')));
    document.querySelectorAll('a, button').forEach(el => el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering')));
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('is-visible'));
})();
