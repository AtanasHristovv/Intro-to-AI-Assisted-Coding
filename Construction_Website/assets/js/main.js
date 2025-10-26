document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('open');
  });

  // Close mobile menu after clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => navList.classList.remove('open'));
  });

  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Active nav link highlighting on scroll
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function onScroll() {
    const scrollPos = window.scrollY + (window.innerHeight / 6);
    let currentId = sections[0].id;

    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    }

    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + currentId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
