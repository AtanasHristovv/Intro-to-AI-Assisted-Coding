// JavaScript interactions for Atanas & Sons single-page site
document.addEventListener('DOMContentLoaded', function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav dropdown toggles
  const dropButtons = document.querySelectorAll('.drop-btn');
  dropButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const li = btn.closest('.nav-item');
      const isOpen = li.classList.contains('open');
      // close all
      document.querySelectorAll('.nav-item.open').forEach(n => n.classList.remove('open'));
      if(!isOpen) li.classList.add('open');
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // close dropdown if clicked outside
  document.addEventListener('click', (e) => {
    if(!e.target.closest('.nav-item')){
      document.querySelectorAll('.nav-item.open').forEach(n => n.classList.remove('open'));
      dropButtons.forEach(b => b.setAttribute('aria-expanded','false'));
    }
  });

  // mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  navToggle && navToggle.addEventListener('click', ()=>{
    const open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target){
          target.scrollIntoView({behavior:'smooth',block:'start'});
        }
        // close mobile nav after selection
        navList.classList.remove('open');
        navToggle && navToggle.setAttribute('aria-expanded','false');
      }
    });
  });

  // contact form basic handling (no backend) — show quick feedback
  const form = document.getElementById('contactForm');
  const clearBtn = document.getElementById('clearForm');
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const contact = form.contact.value.trim();
    if(!name || !contact){
      alert('Please fill name and contact.');
      return;
    }
    // Simulate a send
    alert('Thanks, ' + name + '! Your request was received. We will contact you shortly.');
    form.reset();
  });
  clearBtn && clearBtn.addEventListener('click', ()=>{
    form.reset();
  });

  // Book button scroll
  const bookBtn = document.getElementById('bookBtn');
  bookBtn && bookBtn.addEventListener('click', ()=>{
    document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
  });
});
