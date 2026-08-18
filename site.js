// Emily Armstrong portfolio — shared interactions
(function(){
  // Sticky nav shadow on scroll
  const nav = document.querySelector('.nav');
  const onNav = () => { if(nav) nav.classList.toggle('scrolled', window.scrollY > 8); };

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
  }

  // Scroll reveal — scroll-based (robust across hosting/iframe contexts)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = Array.from(document.querySelectorAll('.reveal'));

  reveals.forEach(el => {
    const d = el.dataset.delay;
    if(d) el.style.animationDelay = d + 'ms';
  });

  if(reduce){
    onNav();
    return;
  }

  // motion allowed: enable hidden-then-reveal behavior
  document.documentElement.classList.add('reveal-on');

  let pending = reveals.slice();
  function check(){
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const trigger = vh * 0.92;
    pending = pending.filter(el => {
      const top = el.getBoundingClientRect().top;
      if(top < trigger){ el.classList.add('in'); return false; }
      return true;
    });
  }

  let ticking = false;
  function onScroll(){
    onNav();
    if(!ticking){
      ticking = true;
      requestAnimationFrame(() => { check(); ticking = false; });
    }
  }

  window.addEventListener('scroll', onScroll, { passive:true });
  window.addEventListener('resize', onScroll, { passive:true });
  window.addEventListener('load', () => { check(); });
  // initial passes (cover fonts/layout settling)
  check();
  requestAnimationFrame(check);
  setTimeout(check, 120);
  onNav();

  // Showcase carousel(s)
  document.querySelectorAll('.cs-carousel').forEach(car => {
    const track = car.querySelector('.cc-track');
    const slides = Array.from(car.querySelectorAll('.cc-slide'));
    const dots = Array.from(car.querySelectorAll('.cc-dot'));
    let i = 0;
    function go(n){
      i = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-100 * i) + '%)';
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    }
    car.querySelector('.cc-prev').addEventListener('click', () => go(i - 1));
    car.querySelector('.cc-next').addEventListener('click', () => go(i + 1));
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  });
})();
