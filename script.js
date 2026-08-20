// =========================================================
// NH SOLUTIONS — script.js
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Ano no rodapé ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Menu mobile ----
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.classList.toggle('is-active', isOpen);
    });

    // fecha o menu ao clicar em um link (mobile)
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Revelação ao rolar a página ----
  const revealEls = document.querySelectorAll('[data-reveal]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // ---- Formulário de contato ----
  // Este site não tem backend: aqui apenas validamos e mostramos uma
  // mensagem de confirmação. Para receber os envios de verdade, troque
  // este trecho por uma chamada à sua API, a um serviço de formulários
  // (ex: Formspree, EmailJS) ou a um endpoint próprio.
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form && status) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const mensagem = form.mensagem.value.trim();

      if (!nome || !email || !mensagem) {
        status.textContent = 'Preencha todos os campos antes de enviar.';
        status.style.color = '#FF6B35';
        return;
      }

      // Simulação de envio (substitua pela sua integração real)
      status.textContent = `Obrigado, ${nome}! Recebi sua mensagem e respondo em breve pelo e-mail informado.`;
      status.style.color = '#5EEAD4';
      form.reset();
    });
  }

});