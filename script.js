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
    // Detect which button was clicked
    let chosenChannel = 'email';
    form.querySelectorAll('button[name="channel"]').forEach((btn) => {
      btn.addEventListener('click', () => { chosenChannel = btn.value; });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nome     = form.nome.value.trim();
      const contato  = form.email.value.trim();
      const mensagem = form.mensagem.value.trim();

      if (!nome || !contato || !mensagem) {
        status.textContent = 'Preencha todos os campos antes de enviar.';
        status.style.color = '#FF6B35';
        return;
      }

      if (chosenChannel === 'email') {
        const subject = encodeURIComponent(`Contato via site — ${nome}`);
        const body    = encodeURIComponent(`Nome: ${nome}\nContato: ${contato}\n\nMensagem:\n${mensagem}\n\nPodemos conversar sobre meu projeto?`);
        window.location.href = `mailto:contato.nhsolutions@gmail.com?subject=${subject}&body=${body}`;

      } else if (chosenChannel === 'instagram') {
        window.open('https://ig.me/m/nh.solutiions', '_blank');

      } else if (chosenChannel === 'whatsapp') {
        const text = encodeURIComponent(`Olá! Meu nome é ${nome} (${contato}).\n\n${mensagem}\n\nPodemos conversar sobre meu projeto?`);
        window.open(`https://wa.me/5541988031014?text=${text}`, '_blank');
      }

      status.textContent = `Redirecionando, ${nome}! Você será levado ao canal escolhido para finalizar o envio.`;
      status.style.color = '#5EEAD4';
      form.reset();
    });
  }

  // ---- Portfólio / Galeria ----
  const galleryTrack = document.querySelector('.pf-gallery-track');
  const btnPrev = document.querySelector('.pf-prev');
  const btnNext = document.querySelector('.pf-next');
  const dotsContainer = document.querySelector('.pf-dots');
  const slides = document.querySelectorAll('.pf-slide');

  if (galleryTrack && slides.length > 0) {
    // Create dots
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.classList.add('pf-dot');
      if (index === 0) dot.classList.add('is-active');
      dot.setAttribute('aria-label', `Ir para a imagem ${index + 1}`);
      dot.addEventListener('click', () => {
        const slideWidth = slides[0].getBoundingClientRect().width;
        // Also account for gap, gap is 16px (1rem usually)
        const gap = 16;
        galleryTrack.scrollTo({
          left: (slideWidth + gap) * index,
          behavior: 'smooth'
        });
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.pf-dot');

    // Update dots on scroll
    galleryTrack.addEventListener('scroll', () => {
      const scrollPos = galleryTrack.scrollLeft;
      const slideWidth = slides[0].getBoundingClientRect().width;
      const gap = 16;
      const activeIndex = Math.round(scrollPos / (slideWidth + gap));

      dots.forEach((dot, index) => {
        dot.classList.toggle('is-active', index === activeIndex);
      });
    });

    // Arrow buttons
    if (btnPrev && btnNext) {
      btnPrev.addEventListener('click', () => {
        const slideWidth = slides[0].getBoundingClientRect().width;
        const gap = 16;
        galleryTrack.scrollBy({ left: -(slideWidth + gap), behavior: 'smooth' });
      });

      btnNext.addEventListener('click', () => {
        const slideWidth = slides[0].getBoundingClientRect().width;
        const gap = 16;
        galleryTrack.scrollBy({ left: (slideWidth + gap), behavior: 'smooth' });
      });
    }
  }

});