/**
 * Portafolio Profesional — Ángel Uriel Valadez Zúñiga
 * Funcionalidad:
 * 1. Menú móvil accesible
 * 2. Modal de caso técnico por proyecto (arquitectura, retos, métricas y trap de foco)
 * 3. Validación del formulario de contacto del lado del cliente
 */

const PROJECT_CASE_STUDIES = {
  "legends-of-pop": {
    meta: "Septiembre 2026 · Equipo de 4 integrantes · Rol: Desarrollador Web y Diseñador",
    title: "Legends of Pop — Sitio Web Interactivo con Visor 3D",
    architecture:
      "Arquitectura multipágina estática servida en el borde mediante Cloudflare Workers. Consta de un índice principal conectado a 20 páginas individuales de artistas, cada una estructurada con HTML5 semántico, hojas de estilo modulares en CSS3, animaciones de entrada y transición con Anime.js, e integración de modelos tridimensionales (.glb) mediante Google Model Viewer.",
    challenges: [
      "Optimizar la carga y renderizado de 20 modelos 3D (.glb) sin degradar la fluidez de navegación en dispositivos móviles y de escritorio.",
      "Implementar ventanas modales accesibles con navegación completa por teclado (Tab, Shift+Tab y Escape) y gestión de foco.",
      "Mantener consistencia visual y estructural entre 20 páginas dedicadas con biografías, líneas del tiempo y discografías."
    ],
    results: [
      "Despliegue público exitoso y activo en producción (legendsofpop.informatic.workers.dev).",
      "20 páginas individuales responsivas y 20 modelos 3D interactivos integrados.",
      "Navegación accesible por teclado validada en modales y secciones principales."
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Anime.js", "Google Model Viewer", "Font Awesome", "Cloudflare Workers"],
    links: [
      { label: "Abrir demo en vivo", href: "https://legendsofpop.informatic.workers.dev/", variant: "btn-primary" },
      { label: "Repositorio GitHub", href: "https://github.com/zglov?tab=repositories", variant: "btn-secondary" }
    ]
  },
  baps: {
    meta: "Verano 2026 · Estancia Verano Delfín (ITESI) · Equipo de 2 integrantes",
    title: "BAPS — Videojuego Educativo Autónomo con Cámara IA",
    architecture:
      "Sistema embebido autónomo sobre Raspberry Pi y Raspberry Pi OS conectado a una pantalla LCD táctil de 7 pulgadas y una cámara con procesamiento de visión por computadora en Python. La captura de video alimenta un módulo de detección de gestos de mano y dedos que traduce posturas en eventos del juego (saltar, agacharse y mover el cursor) sin teclado ni mouse.",
    challenges: [
      "Estabilizar la detección de gestos ante condiciones variables de baja iluminación y movimientos rápidos de mano.",
      "Calibrar la distancia óptima entre el usuario, la cámara IA y la pantalla táctil de 7 pulgadas para respuesta en tiempo real.",
      "Configurar el entorno completo de hardware y sistema operativo para operación autónoma sin periféricos externos."
    ],
    results: [
      "Prototipo autónomo funcional entregado en la estancia de investigación Verano Delfín 2026.",
      "Operación 100% libre de periféricos externos mediante cámara IA y pantalla táctil.",
      "Reducción de falsos negativos en detección mediante pruebas iterativas de distancia e iluminación."
    ],
    stack: ["Python", "Visión por Computadora", "Cámara IA", "Raspberry Pi OS", "Pantalla LCD Táctil 7\""],
    links: [
      { label: "Repositorio GitHub", href: "https://github.com/zglov?tab=repositories", variant: "btn-primary" }
    ]
  },
  hydrohero: {
    meta: "2025 · Certamen TrackTalent (JAPAMI) · Equipo de 3 integrantes",
    title: "HydroHero — Videojuego Interactivo sobre el Cuidado del Agua",
    architecture:
      "Aplicación educativa desarrollada en Python (IDE Spyder) con arquitectura modular que separa la interfaz de menús principales (Jugar, Tutorial, Salir), el bucle de juego y el módulo de entrada por control de movimiento de mano, orientada a concientizar sobre el uso responsable del agua.",
    challenges: [
      "Diseñar flujos de menú claros e intuitivos (Jugar, Tutorial, Salir) comprensibles para usuarios sin experiencia previa en control por movimiento.",
      "Ejecutar pruebas funcionales sistemáticas en Python para validar transiciones, colisiones y estabilidad durante la demostración en vivo."
    ],
    results: [
      "3.er lugar entre los proyectos participantes en el certamen TrackTalent ante representantes de JAPAMI (2025).",
      "Acreditación de servicio social mediante entrega de prototipo operativo evaluado por cliente externo."
    ],
    stack: ["Python", "IDE Spyder", "Control por Movimiento de Mano", "Diseño de Interfaz"],
    links: [
      { label: "Repositorio GitHub", href: "https://github.com/zglov?tab=repositories", variant: "btn-primary" }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initProjectModal();
  initContactForm();
});

function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav-menu");
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Abrir menú de navegación");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  if (!modal || !closeBtn) return;

  const metaEl = document.getElementById("modal-meta");
  const titleEl = document.getElementById("modal-title");
  const archEl = document.getElementById("modal-architecture");
  const challengesEl = document.getElementById("modal-challenges");
  const resultsEl = document.getElementById("modal-results");
  const stackEl = document.getElementById("modal-stack");
  const linksEl = document.getElementById("modal-links");

  let lastFocusedElement = null;

  const openModal = (projectId) => {
    const data = PROJECT_CASE_STUDIES[projectId];
    if (!data) return;

    lastFocusedElement = document.activeElement;
    metaEl.textContent = data.meta;
    titleEl.textContent = data.title;
    archEl.textContent = data.architecture;

    challengesEl.replaceChildren(
      ...data.challenges.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );

    resultsEl.replaceChildren(
      ...data.results.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );

    stackEl.replaceChildren(
      ...data.stack.map((tech) => {
        const li = document.createElement("li");
        li.textContent = tech;
        return li;
      })
    );

    linksEl.replaceChildren(
      ...data.links.map((item) => {
        const a = document.createElement("a");
        a.className = `btn btn-sm ${item.variant}`;
        a.href = item.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = item.label;
        return a;
      })
    );

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  };

  document.querySelectorAll("[data-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-project-modal"));
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = modal.querySelectorAll(
        'button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  const fields = {
    name: {
      input: document.getElementById("contact-name"),
      error: document.getElementById("error-name"),
      validate: (val) => (val.trim().length >= 3 ? "" : "Ingresa tu nombre completo (mínimo 3 caracteres).")
    },
    email: {
      input: document.getElementById("contact-email"),
      error: document.getElementById("error-email"),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
          ? ""
          : "Ingresa un correo electrónico válido (ej. nombre@empresa.com)."
    },
    subject: {
      input: document.getElementById("contact-subject"),
      error: document.getElementById("error-subject"),
      validate: (val) => (val.trim().length >= 4 ? "" : "Especifica un asunto (mínimo 4 caracteres).")
    },
    message: {
      input: document.getElementById("contact-message"),
      error: document.getElementById("error-message"),
      validate: (val) => (val.trim().length >= 15 ? "" : "Escribe un mensaje de al menos 15 caracteres.")
    }
  };

  const validateField = (key) => {
    const field = fields[key];
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("blur", () => validateField(key));
    fields[key].input.addEventListener("input", () => {
      if (fields[key].input.getAttribute("aria-invalid") === "true") {
        validateField(key);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.className = "form-feedback";
    feedback.textContent = "";

    const results = Object.keys(fields).map((key) => validateField(key));
    const isValid = results.every(Boolean);

    if (!isValid) {
      const firstInvalid = Object.values(fields).find(
        (f) => f.input.getAttribute("aria-invalid") === "true"
      );
      if (firstInvalid) firstInvalid.input.focus();
      feedback.classList.add("is-error");
      feedback.textContent = "Revisa los campos marcados antes de enviar.";
      return;
    }

    const name = fields.name.input.value.trim();
    const subject = encodeURIComponent(`[Portafolio] ${fields.subject.input.value.trim()}`);
    const body = encodeURIComponent(
      `Hola Ángel,\n\nSoy ${name} (${fields.email.input.value.trim()}).\n\n${fields.message.input.value.trim()}`
    );

    feedback.classList.add("is-success");
    feedback.textContent =
      "Formulario validado correctamente. Se abrirá tu cliente de correo para completar el envío.";

    window.location.href = `mailto:angelvaladez2307@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
    Object.values(fields).forEach((f) => f.input.setAttribute("aria-invalid", "false"));
  });
}
