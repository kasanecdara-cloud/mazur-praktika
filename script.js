// Accessible reveal-on-scroll and a single-open FAQ accordion.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll('.intro, .dark-inner, .program, .outcomes, .host, .details, .price, .faq, .final-cta');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => observer.observe(el));
  }

  const questions = [...document.querySelectorAll('.faq details')];
  questions.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) questions.forEach((other) => { if (other !== item) other.open = false; });
    });
  });
})();
