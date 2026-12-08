document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Reading Progress Bar & Scrollspy
  const progress = document.getElementById('scrollProgress');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(document.querySelectorAll('section[id]'));

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && docHeight > 0) {
      progress.style.width = `${Math.min(100, (window.scrollY / docHeight) * 100)}%`;
    }
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { passive: true });

  // 3. Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // 4. Interactive Package Recommender
  const packages = [
    {
      title: 'Emprendedor básico',
      price: 'S/ 40',
      desc: 'Diagnóstico y orientación inicial para identificar la ruta de formalización de tu negocio.',
      waText: 'Hola EMPRENDE LEGAL, me interesa el paquete Emprendedor básico (S/ 40).'
    },
    {
      title: 'Emprendedor formal',
      price: 'S/ 90',
      desc: 'Orientación completa sobre inscripción en el RUC, Clave SOL y elección del régimen tributario.',
      waText: 'Hola EMPRENDE LEGAL, me interesa el paquete Emprendedor formal (S/ 90).'
    },
    {
      title: 'Negocio autorizado',
      price: 'S/ 120',
      desc: 'Orientación sobre licencia municipal de funcionamiento, zonificación y requisitos de seguridad.',
      waText: 'Hola EMPRENDE LEGAL, me interesa el paquete Negocio autorizado (S/ 120).'
    },
    {
      title: 'Formalización integral',
      price: 'S/ 200',
      desc: 'Evaluación y acompañamiento en todos los trámites necesarios para formalizar tu negocio.',
      waText: 'Hola EMPRENDE LEGAL, me interesa el paquete Formalización integral (S/ 200).'
    }
  ];

  const recButtons = document.querySelectorAll('.rec-btn');
  const recTitle = document.getElementById('recTitle');
  const recPrice = document.getElementById('recPrice');
  const recDesc = document.getElementById('recDesc');
  const recWa = document.getElementById('recWa');

  recButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      recButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const idx = Number(btn.dataset.pkg);
      const pkg = packages[idx];
      if (pkg && recTitle && recPrice && recDesc && recWa) {
        recTitle.textContent = pkg.title;
        recPrice.textContent = pkg.price;
        recDesc.textContent = pkg.desc;
        recWa.href = `https://wa.me/51917464370?text=${encodeURIComponent(pkg.waText)}`;
      }
    });
  });

  // 5. Interactive 6-Step Flow
  const steps = document.querySelectorAll('#flowGrid .step');
  steps.forEach((step) => {
    step.addEventListener('click', () => {
      steps.forEach((s) => s.classList.remove('active'));
      step.classList.add('active');
    });
  });

  // 6. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (q) {
      q.addEventListener('click', () => {
        const isOpen = item.classList.toggle('open');
        q.setAttribute('aria-expanded', String(isOpen));
      });
    }
  });

  // 7. Subtle Hero Background Parallax
  const heroBg = document.getElementById('heroBg');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroBg && !reduceMotion) {
    window.addEventListener('scroll', () => {
      if (window.innerWidth > 720 && window.scrollY < 700) {
        heroBg.style.transform = `scale(1.06) translateY(${window.scrollY * 0.14}px)`;
      }
    }, { passive: true });
  }

  // 8. Campaign Gallery Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('.gallery-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (lightbox && lightboxImg) {
        lightboxImg.src = card.dataset.img || '';
        lightboxImg.alt = card.dataset.alt || '';
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      }
    });
  });
  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  };
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
