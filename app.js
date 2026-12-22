/* ==========================================================================
   Portafolio — Datos de trayectoria, proyectos y UI interactiva
   ========================================================================== */

const EXPERIENCE_CARDS = [
  {
    id: 'sicte-dev',
    period: 'Feb 2026 – Actualidad',
    title: 'Desarrollador Full Stack',
    company: 'Sicte',
    summary:
      'Construcción de interfaces en Vue.js y PrimeVue, integración backend con MariaDB y automatización con IA.',
    details: [
      'Diseño y desarrollo de interfaces de usuario modernas, interactivas y responsivas con Vue.js, PrimeVue y PrimeFlex.',
      'Integración Full Stack conectando la lógica del frontend con servicios backend y optimizando consultas en MariaDB.',
      'Automatización de procesos internos mediante ingeniería de prompts y herramientas de IA para acelerar entregas.',
      'Modelado de datos y estructuras relacionales enfocadas en persistencia, integridad y rendimiento.'
    ],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`
  },
  {
    id: 'sqa-qa',
    period: 'Sep 2024 – Mar 2025',
    title: 'Analista QA Bancario',
    company: 'SQA S.A. · Banco de Bogotá',
    summary:
      'Diseño y ejecución de pruebas funcionales y de regresión para aplicaciones críticas del sector financiero.',
    details: [
      'Diseño, documentación y ejecución de casos de prueba funcionales y regresiones en aplicaciones críticas bancarias.',
      'Identificación, reporte y seguimiento del ciclo de vida de bugs junto a los equipos de desarrollo.',
      'Participación activa en ceremonias ágiles Scrum (Sprint Planning, Daily Meetings y Retrospectivas).'
    ],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>`
  },
  {
    id: 'sicte-telecom',
    period: 'Ago 2025 – Feb 2026',
    title: 'Infraestructura & Redes',
    company: 'Sicte Telecomunicaciones',
    summary:
      'Fibra óptica, diagnóstico avanzado de conectividad, enrutamiento y soporte técnico en entornos exigentes.',
    details: [
      'Instalación y configuración de infraestructura de fibra óptica y dispositivos de red corporativos y residenciales.',
      'Diagnóstico y resolución de fallas técnicas en conectividad, enrutamiento y cableado estructurado.',
      'Soporte técnico especializado y gestión de requerimientos críticos asegurando continuidad del servicio.'
    ],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`
  },
  {
    id: 'educacion',
    period: '2026 – 2027',
    title: 'Formación',
    company: 'UNINPAHU',
    summary:
      'Tecnólogo en Desarrollo de Software (graduado, 2026).<br>Ingeniería en Desarrollo de Software (en curso).',
    details: [
      'Tecnólogo en Desarrollo de Software — UNINPAHU (graduado, 2026).',
      'Ingeniería en Desarrollo de Software — UNINPAHU (2026 – 2027, en curso).'
    ],
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`
  }
];

const PROJECTS = [
  {
    id: 'ruta-segura',
    kicker: 'Proyecto Destacado · PWA',
    title: 'Ruta Segura',
    description:
      'Aplicación web progresiva de alertas de seguridad vial y urbana en tiempo real tipo Waze. Incluye mapa de calor histórico, reportes comunitarios con vencimiento automático, geofencing GPS y alertas por voz.',
    highlights: [
      'Frontend en Vue 3 + PrimeVue + Leaflet con alertas de voz (SpeechSynthesis) y vibración.',
      'Backend asíncrono en FastAPI (Python) con WebSockets para actualizaciones instantáneas.',
      'PostgreSQL + PostGIS con índices espaciales GIST para consultas por cercanía.',
      'Stack contenedorizado con Docker Compose listo para producción.'
    ],
    stack: ['Vue 3', 'FastAPI', 'PostgreSQL', 'PostGIS', 'WebSockets', 'Docker'],
    repoUrl: 'https://github.com/xbernxxl/ruta-segura',
    visual: 'ruta'
  },
  {
    id: 'motel-map',
    kicker: 'Proyecto Destacado · Full Stack',
    title: 'Motel Map',
    description:
      'Plataforma web móvil para georreferenciar, comparar y reservar alojamientos cercanos en tiempo real. Prioriza la privacidad, tarifas claras y un flujo de reserva rápido sin llamadas.',
    highlights: [
      'Mapa interactivo con cálculo de distancia en kilómetros y listado por proximidad.',
      'API RESTful en Node.js + Express conectada a base de datos relacional MariaDB.',
      'Registro e inicio de sesión con perfil e historial de reservas.',
      'Despliegue con Docker y proxy inverso Nginx.'
    ],
    stack: ['Angular 19', 'Ionic 8', 'Node.js', 'Express', 'MariaDB', 'Docker'],
    repoUrl: 'https://github.com/xbernxxl/motel-map',
    visual: 'motel'
  }
];

function getProjectVisual(type) {
  if (type === 'ruta') {
    return `
      <svg viewBox="0 0 600 360" fill="none" role="img" aria-label="Vista previa estilizada de Ruta Segura">
        <rect width="600" height="360" fill="#0d081c"/>
        <rect x="20" y="20" width="560" height="320" rx="12" fill="#16102b" stroke="#2f2352"/>
        <rect x="20" y="20" width="560" height="36" rx="12" fill="#1f163b"/>
        <circle cx="42" cy="38" r="5" fill="#f87171"/>
        <circle cx="60" cy="38" r="5" fill="#facc15"/>
        <circle cx="78" cy="38" r="5" fill="#4ade80"/>
        <g stroke="#261c45" stroke-width="1">
          <path d="M20 120h560M20 180h560M20 240h560"/>
          <path d="M120 56v284M220 56v284M320 56v284M420 56v284M500 56v284"/>
        </g>
        <circle cx="380" cy="176" r="72" fill="#ef4444" fill-opacity="0.14"/>
        <circle cx="380" cy="176" r="36" fill="#ef4444" fill-opacity="0.26"/>
        <path d="M84 278 C 180 264, 210 206, 292 194 S 430 218, 520 108" stroke="#a78bfa" stroke-width="5" stroke-linecap="round"/>
        <circle cx="84" cy="278" r="9" fill="#34d399" stroke="#0d081c" stroke-width="3"/>
        <circle cx="380" cy="176" r="8" fill="#f87171" stroke="#0d081c" stroke-width="3"/>
        <circle cx="520" cy="108" r="9" fill="#38bdf8" stroke="#0d081c" stroke-width="3"/>
        <rect x="44" y="82" width="168" height="62" rx="10" fill="#100b21" fill-opacity="0.92" stroke="#6d28d9"/>
        <rect x="60" y="100" width="88" height="8" rx="4" fill="#c4b5fd"/>
        <rect x="60" y="118" width="128" height="7" rx="3.5" fill="#3d2d6b"/>
      </svg>`;
  }

  if (type === 'motel') {
    return `
      <svg viewBox="0 0 600 360" fill="none" role="img" aria-label="Vista previa estilizada de Motel Map">
        <rect width="600" height="360" fill="#0d081c"/>
        <rect x="20" y="20" width="560" height="320" rx="12" fill="#16102b" stroke="#2f2352"/>
        <g stroke="#241b40" stroke-width="1">
          <path d="M20 110h560M20 180h560M20 250h560"/>
          <path d="M150 20v320M300 20v320M450 20v320"/>
        </g>
        <circle cx="300" cy="180" r="118" fill="#7c3aed" fill-opacity="0.08" stroke="#a78bfa" stroke-opacity="0.38" stroke-dasharray="6 6"/>
        <circle cx="300" cy="180" r="70" fill="#6366f1" fill-opacity="0.12" stroke="#818cf8" stroke-opacity="0.5"/>
        <circle cx="300" cy="180" r="12" fill="#c4b5fd" stroke="#0d081c" stroke-width="4"/>
        <rect x="116" y="88" width="96" height="44" rx="10" fill="#1e1538" stroke="#a78bfa"/>
        <text x="164" y="115" text-anchor="middle" fill="#ede9fe" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">0.8 km</text>
        <rect x="386" y="112" width="96" height="44" rx="10" fill="#1e1538" stroke="#38bdf8"/>
        <text x="434" y="139" text-anchor="middle" fill="#e0f2fe" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">1.4 km</text>
        <rect x="170" y="232" width="96" height="44" rx="10" fill="#1e1538" stroke="#a78bfa"/>
        <text x="218" y="259" text-anchor="middle" fill="#ede9fe" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">2.1 km</text>
      </svg>`;
  }

  return '';
}

const experienceGrid = document.getElementById('experienceGrid');
const featuredStack = document.getElementById('featuredStack');
const modal = document.getElementById('detailModal');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalFoot = document.getElementById('modalFoot');
const modalClose = document.getElementById('modalClose');
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

let lastFocused = null;

function renderExperience() {
  experienceGrid.innerHTML = EXPERIENCE_CARDS.map(
    (item) => `
      <article class="exp-card">
        <div class="exp-top">
          <div class="exp-icon" aria-hidden="true">${item.icon}</div>
          <span class="exp-period">${item.period}</span>
        </div>
        <div class="exp-body">
          <span class="exp-company">${item.company}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>
        <div class="exp-foot">
          <button type="button" class="btn btn-sm" data-exp-id="${item.id}">Ver detalles</button>
        </div>
      </article>`
  ).join('');

  experienceGrid.querySelectorAll('[data-exp-id]').forEach((btn) => {
    btn.addEventListener('click', () => openExperienceModal(btn.getAttribute('data-exp-id')));
  });
}

function renderProjects() {
  featuredStack.innerHTML = PROJECTS.map(
    (project, index) => `
      <article class="featured-project ${index % 2 === 1 ? 'is-reversed' : ''}">
        <div class="fp-content">
          <span class="fp-kicker">${project.kicker}</span>
          <h3>${project.title}</h3>
          <p class="fp-description">${project.description}</p>
          <ul class="fp-stack" aria-label="Tecnologías usadas">
            ${project.stack.map((tech) => `<li>${tech}</li>`).join('')}
          </ul>
          <div class="fp-actions">
            <button type="button" class="btn btn-sm" data-project-id="${project.id}">Ver detalles</button>
            ${project.repoUrl
        ? `<a href="${project.repoUrl}" class="btn btn-subtle btn-sm" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
        : ''
      }
          </div>
        </div>
        <div class="fp-visual">${getProjectVisual(project.visual)}</div>
      </article>`
  ).join('');

  featuredStack.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project-id')));
  });
}

function openModal(kicker, title, bodyHtml, footerHtml) {
  lastFocused = document.activeElement;
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalFoot.innerHTML = footerHtml;

  const dismiss = document.getElementById('modalDismiss');
  if (dismiss) dismiss.addEventListener('click', closeModal);

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function openExperienceModal(id) {
  const item = EXPERIENCE_CARDS.find((x) => x.id === id);
  if (!item) return;

  openModal(
    `${item.period} · ${item.company}`,
    item.title,
    `<ul>${item.details.map((line) => `<li>${line}</li>`).join('')}</ul>`,
    `<button type="button" class="btn btn-sm" id="modalDismiss">Cerrar</button>`
  );
}

function openProjectModal(id) {
  const project = PROJECTS.find((x) => x.id === id);
  if (!project) return;

  openModal(
    project.kicker,
    project.title,
    `
      <p>${project.description}</p>
      <div>
        <h4>Aspectos técnicos</h4>
        <ul>${project.highlights.map((line) => `<li>${line}</li>`).join('')}</ul>
      </div>
      <div>
        <h4>Tecnologías</h4>
        <p>${project.stack.join(' · ')}</p>
      </div>
    `,
    `
      ${project.repoUrl
      ? `<a href="${project.repoUrl}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>`
      : ''
    }
      <button type="button" class="btn btn-sm" id="modalDismiss">Cerrar</button>
    `
  );
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

// Menú móvil
navToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

const navLinks = Array.from(siteNav.querySelectorAll('a'));
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navLinks.forEach((a) => a.classList.remove('is-active'));
    link.classList.add('is-active');
  });
});

// Marcar sección activa al hacer scroll
const sections = Array.from(document.querySelectorAll('main section[id]'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((a) => {
          a.classList.toggle('is-active', a.getAttribute('href') === id);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((sec) => observer.observe(sec));
}

// Formulario de contacto conectado a Cloudflare Pages Function (/api/contact -> Telegram)
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const contact = document.getElementById('senderContact').value.trim();
  const message = document.getElementById('senderMessage').value.trim();
  const website = document.getElementById('companyWebsite').value.trim();

  if (!name || !contact || !message) {
    formStatus.textContent = 'Completa tu nombre, tu medio de contacto y el mensaje antes de enviar.';
    formStatus.className = 'form-note is-error';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';
  formStatus.textContent = 'Enviando mensaje...';
  formStatus.className = 'form-note';

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, contact, message, website })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || 'No se pudo enviar el mensaje. Intenta de nuevo.');
    }

    formStatus.textContent = 'Mensaje enviado. Te responderé pronto por el medio que dejaste.';
    formStatus.className = 'form-note is-success';
    contactForm.reset();
  } catch (error) {
    formStatus.textContent =
      error.message || 'Error al enviar el mensaje. Intenta nuevamente más tarde.';
    formStatus.className = 'form-note is-error';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar mensaje';
  }
});

document.getElementById('currentYear').textContent = new Date().getFullYear();
renderExperience();
renderProjects();
