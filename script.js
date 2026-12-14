/* Быстрые настройки лендинга — меняйте дату, число мест, оплату и интеграции здесь. */
const SITE_CONFIG = {
  dateLabel: "17 декабря",
  timeLabel: "19:00",
  timezone: "МСК",
  totalSeats: 12,
  remainingSeats: 4,
  paymentUrl: "https://auth.robokassa.ru/merchant/Invoice/Gthwg6JxQ024Bkfd5rc4BA",
  webhookUrl: "https://script.google.com/macros/s/AKfycbyK02EFpUq4JPsvoQ0fAbIhj2iA6bnf_igJpS7F61TByJAJTEY0Z6-MkybhzPF5j1dv/exec"
};

document.addEventListener("DOMContentLoaded", () => {
  const dateText = `${SITE_CONFIG.dateLabel} · ${SITE_CONFIG.timeLabel} ${SITE_CONFIG.timezone}`;
  const heroDate = document.querySelector("#hero-date");
  const formatDate = document.querySelector("#format-date");
  const seatsLabel = document.querySelector("#seats-label");

  if (heroDate) heroDate.textContent = dateText;
  if (formatDate) formatDate.textContent = dateText;
  if (seatsLabel) {
    seatsLabel.textContent = `Осталось ${SITE_CONFIG.remainingSeats} мест из ${SITE_CONFIG.totalSeats}`;
  }

  // Визуализация прогресса заполнения мест
  const seatsBar = document.querySelector("#seats-bar");
  if (seatsBar) {
    const taken = SITE_CONFIG.totalSeats - SITE_CONFIG.remainingSeats;
    const pct = Math.min(100, Math.max(0, Math.round((taken / SITE_CONFIG.totalSeats) * 100)));
    seatsBar.style.width = `${pct}%`;
  }

  const modal = document.querySelector("#booking-modal");
  const form = document.querySelector("#booking-form");
  const error = document.querySelector("#form-error");
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => modal.querySelector('input[name="fullName"]').focus(), 80);
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  document.querySelectorAll(".js-book").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      openModal();
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  // Отправка заявки в Google Таблицу
  async function sendToGoogleSheet(data) {
    if (!SITE_CONFIG.webhookUrl) return;
    await fetch(SITE_CONFIG.webhookUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    });
  }

  if (form) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      error.textContent = "";
      if (!form.reportValidity()) return;

      const data = Object.fromEntries(new FormData(form).entries());
      delete data.consent;
      data.masterclass = "Прорыв в продажах — Алексей Мазур";
      data.price = "990 RUB";
      data.eventDate = dateText;
      data.createdAt = new Date().toISOString();

      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Сохраняем заявку...";
      }

      try {
        const leads = JSON.parse(localStorage.getItem("mazurMasterclassLeads") || "[]");
        leads.push(data);
        localStorage.setItem("mazurMasterclassLeads", JSON.stringify(leads));
        localStorage.setItem("mazurMasterclassLastLead", JSON.stringify(data));
      } catch (e) {
        // Не блокируем отправку при отключённом localStorage
      }

      try {
        await sendToGoogleSheet(data);
      } catch (err) {
        console.warn("Ошибка отправки в Google Таблицу:", err);
      }

      if (!SITE_CONFIG.paymentUrl || SITE_CONFIG.paymentUrl.includes("ВСТАВЬТЕ")) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
        error.textContent = "Ссылка на оплату ещё не настроена. Свяжитесь с организатором.";
        return;
      }

      window.location.href = SITE_CONFIG.paymentUrl;
    });
  }

  // Анимация появления блоков при прокрутке
  const revealTargets = document.querySelectorAll(".pain-card,.program-row,.format-card,.practice-note,.review-shell,.price-card,.funnel-col");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
});
