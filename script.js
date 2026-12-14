document.addEventListener('DOMContentLoaded', () => {
  const ROBOKASSA_URL = 'https://robokassa.ru';
  const modal = document.getElementById('bookingModal');
  const form = document.getElementById('bookingForm');

  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.js-open-modal').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  document.querySelectorAll('.js-close-modal').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lead = {
        fullName: form.fullName.value.trim(),
        telegram: form.telegram.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('mazur_mk_lead', JSON.stringify(lead));
      window.location.href = ROBOKASSA_URL;
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.section').forEach((sec) => {
    sec.classList.add('reveal');
    observer.observe(sec);
  });
});

