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

  // 9. Super Interactive WhatsApp Bot
  const botWindow = document.getElementById('botWindow');
  const botLauncher = document.getElementById('botLauncher');
  const botClose = document.getElementById('botClose');
  const botReset = document.getElementById('botReset');
  const botTeaser = document.getElementById('botTeaser');
  const botTeaserClose = document.getElementById('botTeaserClose');
  const botBadge = document.getElementById('botBadge');
  const botMessages = document.getElementById('botMessages');
  const botChips = document.getElementById('botChips');
  const botForm = document.getElementById('botForm');
  const botInput = document.getElementById('botInput');

  const getTime = () => new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  const waHref = (txt) => `https://wa.me/51917464370?text=${encodeURIComponent(txt)}`;

  const mainMenu = [
    { key: 'paquetes', label: 'Paquetes y precios' },
    { key: 'recomendar', label: 'Recomendarme un paquete' },
    { key: 'ruc', label: 'RUC y Clave SOL' },
    { key: 'licencia', label: 'Licencia municipal' },
    { key: 'constitucion', label: 'Natural vs Jurídica' },
    { key: 'permisos', label: 'Permisos especiales' },
    { key: 'modalidad', label: 'Modalidad y horarios' },
    { key: 'docs', label: 'Informe y Tríptico' }
  ];

  const botFlows = {
    paquetes: {
      q: '¿Qué paquetes y precios tienen?',
      a: 'Tenemos 4 paquetes accesibles:<br>• <strong>Emprendedor básico:</strong> S/ 40<br>• <strong>Emprendedor formal:</strong> S/ 90<br>• <strong>Negocio autorizado:</strong> S/ 120<br>• <strong>Formalización integral:</strong> S/ 200<br><em>*No incluyen tasas municipales, notariales ni registrales.</em>',
      wa: 'Hola EMPRENDE LEGAL, quiero información sobre sus paquetes y precios.',
      nextChips: [
        { key: 'pkg40', label: 'Elegir Básico (S/ 40)' },
        { key: 'pkg90', label: 'Elegir Formal (S/ 90)' },
        { key: 'pkg120', label: 'Elegir Autorizado (S/ 120)' },
        { key: 'pkg200', label: 'Elegir Integral (S/ 200)' },
        { key: 'menu', label: '← Menú principal' }
      ]
    },
    recomendar: {
      q: '¿Qué paquete me recomiendan?',
      a: 'Cuéntame en qué etapa está tu negocio y te recomiendo el plan exacto:',
      nextChips: [
        { key: 'pkg40', label: 'Recién empiezo' },
        { key: 'pkg90', label: 'Solo necesito RUC' },
        { key: 'pkg120', label: 'Necesito licencia municipal' },
        { key: 'pkg200', label: 'Quiero todo completo' },
        { key: 'menu', label: '← Menú principal' }
      ]
    },
    pkg40: {
      q: 'Recién empiezo / Emprendedor básico (S/ 40)',
      a: 'Te conviene el paquete <strong>Emprendedor básico (S/ 40)</strong>: incluye diagnóstico y orientación inicial para saber exactamente qué trámites necesita tu negocio.',
      wa: 'Hola EMPRENDE LEGAL, me interesa el paquete Emprendedor básico (S/ 40).'
    },
    pkg90: {
      q: 'Solo necesito RUC / Emprendedor formal (S/ 90)',
      a: 'Tu mejor opción es <strong>Emprendedor formal (S/ 90)</strong>: orientación completa sobre inscripción en el RUC, Clave SOL y elección de régimen tributario.',
      wa: 'Hola EMPRENDE LEGAL, me interesa el paquete Emprendedor formal (S/ 90).'
    },
    pkg120: {
      q: 'Necesito licencia / Negocio autorizado (S/ 120)',
      a: 'Te recomendamos <strong>Negocio autorizado (S/ 120)</strong>: revisamos zonificación, requisitos municipales y condiciones de seguridad para tu licencia.',
      wa: 'Hola EMPRENDE LEGAL, me interesa el paquete Negocio autorizado (S/ 120).'
    },
    pkg200: {
      q: 'Quiero todo completo / Formalización integral (S/ 200)',
      a: 'El plan ideal es <strong>Formalización integral (S/ 200)</strong>: evaluación completa y acompañamiento paso a paso en todos los trámites necesarios.',
      wa: 'Hola EMPRENDE LEGAL, me interesa el paquete Formalización integral (S/ 200).'
    },
    ruc: {
      q: '¿Cómo puedo sacar mi RUC y Clave SOL?',
      a: 'Te guiamos en los requisitos ante SUNAT, obtención de Clave SOL, actualización de datos y elección entre Nuevo RUS, Régimen Especial, MYPE Tributario o General.',
      wa: 'Hola EMPRENDE LEGAL, necesito asesoría para sacar mi RUC y Clave SOL.'
    },
    licencia: {
      q: '¿Qué necesito para mi licencia municipal?',
      a: 'Verificamos la zonificación de tu local, las condiciones de seguridad exigibles (Ley N.º 28976) y te ayudamos a preparar tu expediente municipal.',
      wa: 'Hola EMPRENDE LEGAL, necesito orientación sobre licencia municipal de funcionamiento.'
    },
    constitucion: {
      q: '¿Persona Natural con Negocio o Persona Jurídica?',
      a: 'Analizamos tu nivel de ventas, socios y tipo de actividad para ayudarte a elegir entre Persona Natural con Negocio o constituir una empresa (EIRL, SAC, etc.) vía SID-SUNARP.',
      wa: 'Hola EMPRENDE LEGAL, quiero orientación para elegir entre Persona Natural o Persona Jurídica.'
    },
    permisos: {
      q: '¿Mi rubro necesita permisos especiales?',
      a: 'Identificamos si tu negocio requiere autorizaciones adicionales (alimentos, salud, educación o transporte) antes de que empieces a operar.',
      wa: 'Hola EMPRENDE LEGAL, quiero saber si mi negocio necesita permisos especiales.'
    },
    modalidad: {
      q: '¿Atienden de forma presencial o virtual?',
      a: 'Atendemos en ambas modalidades: <strong>presencial</strong> y <strong>virtual</strong> por WhatsApp y canales digitales para cualquier distrito.',
      wa: 'Hola EMPRENDE LEGAL, deseo agendar una asesoría (presencial o virtual).'
    },
    docs: {
      q: 'Quiero ver el Informe y el Tríptico',
      a: 'Aquí tienes acceso directo a nuestros documentos digitales:',
      extraLinks: [
        { label: 'Ver Informe PDF', href: 'assets/informe_emprende_legal.pdf' },
        { label: 'Ver Tríptico', href: 'triptico.html' }
      ],
      wa: 'Hola EMPRENDE LEGAL, vi su web y deseo más información.'
    }
  };

  const renderChips = (list) => {
    if (!botChips) return;
    botChips.innerHTML = '';
    list.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bot-chip';
      btn.textContent = c.label;
      btn.addEventListener('click', () => handleBotKey(c.key));
      botChips.appendChild(btn);
    });
  };

  const appendUser = (text) => {
    if (!botMessages) return;
    const div = document.createElement('div');
    div.className = 'msg-user';
    div.innerHTML = `${text}<span class="msg-time">${getTime()}</span>`;
    botMessages.appendChild(div);
    botMessages.scrollTop = botMessages.scrollHeight;
  };

  const appendBot = (html, waText, extraLinks = []) => {
    if (!botMessages) return;
    const typing = document.createElement('div');
    typing.className = 'msg-bot typing-bubble';
    typing.innerHTML = '<span></span><span></span><span></span>';
    botMessages.appendChild(typing);
    botMessages.scrollTop = botMessages.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const div = document.createElement('div');
      div.className = 'msg-bot';
      let actions = '<div class="bot-actions-row">';
      if (waText) {
        actions += `<a href="${waHref(waText)}" target="_blank" rel="noopener" class="bot-wa-link">Continuar por WhatsApp</a>`;
      }
      extraLinks.forEach((l) => {
        actions += `<a href="${l.href}" target="_blank" rel="noopener" class="bot-sec-link">${l.label}</a>`;
      });
      actions += '</div>';
      div.innerHTML = `${html}${actions}<span class="msg-time">${getTime()}</span>`;
      botMessages.appendChild(div);
      botMessages.scrollTop = botMessages.scrollHeight;
    }, 360);
  };

  const handleBotKey = (key) => {
    if (key === 'menu') {
      renderChips(mainMenu);
      return;
    }
    const flow = botFlows[key];
    if (!flow) return;
    appendUser(flow.q);
    appendBot(flow.a, flow.wa, flow.extraLinks || []);
    if (flow.nextChips) renderChips(flow.nextChips);
  };

  const initBot = () => {
    if (!botMessages) return;
    botMessages.innerHTML = '';
    const welcome = document.createElement('div');
    welcome.className = 'msg-bot';
    welcome.innerHTML = `¡Hola! Soy el asistente de <strong>EMPRENDE LEGAL</strong>. Elige una opción o escríbenos tu duda para atenderte al toque.<span class="msg-time">${getTime()}</span>`;
    botMessages.appendChild(welcome);
    renderChips(mainMenu);
  };

  const toggleBot = (forceState) => {
    if (!botWindow) return;
    const isOpen = typeof forceState === 'boolean' ? forceState : !botWindow.classList.contains('open');
    botWindow.classList.toggle('open', isOpen);
    botWindow.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      if (botTeaser) botTeaser.classList.add('hidden');
      if (botBadge) botBadge.classList.add('hidden');
    }
  };

  initBot();
  if (botLauncher) botLauncher.addEventListener('click', () => toggleBot());
  if (botClose) botClose.addEventListener('click', () => toggleBot(false));
  if (botReset) botReset.addEventListener('click', initBot);
  if (botTeaserClose && botTeaser) {
    botTeaserClose.addEventListener('click', () => botTeaser.classList.add('hidden'));
  }

  if (botForm && botInput) {
    botForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = botInput.value.trim();
      if (!raw) return;
      botInput.value = '';
      appendUser(raw);

      const low = raw.toLowerCase();
      if (/precio|costo|paquete|cuanto|cuesta|tarifa/.test(low)) {
        appendBot(botFlows.paquetes.a, raw);
      } else if (/ruc|sunat|clave sol|regimen|rus|mype/.test(low)) {
        appendBot(botFlows.ruc.a, raw);
      } else if (/licencia|municipal|local|zonificacion/.test(low)) {
        appendBot(botFlows.licencia.a, raw);
      } else if (/natural|juridica|empresa|constituir|sunarp/.test(low)) {
        appendBot(botFlows.constitucion.a, raw);
      } else if (/permiso|alimento|salud|restaurante|transporte/.test(low)) {
        appendBot(botFlows.permisos.a, raw);
      } else if (/triptico|informe|pdf|documento/.test(low)) {
        appendBot(botFlows.docs.a, raw, botFlows.docs.extraLinks);
      } else {
        appendBot('¡Gracias por escribirnos! Haz clic abajo para enviar tu consulta directamente a nuestro WhatsApp y un asesor te responderá al instante.', raw);
      }
    });
  }
});
