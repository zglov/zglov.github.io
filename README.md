# Portafolio Profesional — Ángel Uriel Valadez Zúñiga

Portafolio web individual desarrollado como carta de presentación técnica para reclutadores y clientes, aplicando diseño centrado en el usuario, arquitectura semántica HTML5, diseño responsivo *mobile-first* y buenas prácticas de accesibilidad.

## Estructura del proyecto

```text
portafolio-angel-valadez/
├── assets/
│   ├── project-legends-of-pop.jpg
│   ├── project-baps.jpg
│   └── project-hydrohero.jpg
├── css/
│   └── styles.css
├── docs/
│   └── CV_Angel_Uriel_Valadez_Zuniga.pdf
├── js/
│   └── main.js
├── index.html
└── README.md
```

## Secciones incluidas

1. **Hero / Presentación**: Nombre completo, especialización, propuesta de valor, descarga directa de CV en PDF y enlaces a contacto y GitHub.
2. **Catálogo de Proyectos**:
   - **Legends of Pop** — Sitio web interactivo con 20 páginas y visor 3D (`.glb`) desplegado en Cloudflare Workers.
   - **BAPS** — Videojuego educativo autónomo con cámara IA y reconocimiento de gestos en Raspberry Pi (Estancia Verano Delfín 2026).
   - **HydroHero** — Videojuego educativo sobre el cuidado del agua, ganador del 3.er lugar en TrackTalent (JAPAMI 2025).
   - **Vista detallada (Modal)**: Cada proyecto cuenta con un modal accesible (`Escape`, *focus trap*) que explica la arquitectura del sistema, retos técnicos superados y métricas/resultados.
3. **Stack Tecnológico y Habilidades**: Clasificado por áreas (Desarrollo Web, Programación e IA, Bases de Datos y Nube, Sistemas/Redes/Hardware e Idiomas), sin barras de porcentaje subjetivas.
4. **Trayectoria y Formación**: Ingeniería en Informática (ITESI), estancia Verano Delfín, TrackTalent JAPAMI y certificaciones verificadas de Google Cloud y Cisco Networking Academy.
5. **Formulario de Contacto y Enlaces**: Validación del lado del cliente en JavaScript con retroalimentación accesible (`aria-live`).

## Tecnologías empleadas

- **HTML5 semántico** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- **CSS3** (Variables CSS, Grid, Flexbox, *Mobile-First*, soporte `prefers-reduced-motion`)
- **JavaScript (ES6+)** (Validación de formulario, gestión de modal accesible y menú móvil)

## Despliegue en GitHub Pages / Vercel / Netlify

1. Crea un repositorio público en GitHub (por ejemplo `portafolio-web`).
2. Realiza commits progresivos documentando la estructura base, estilos, lógica JS y documentación.
3. Activa **GitHub Pages** desde *Settings → Pages → Branch: `main` / `/ (root)`*, o conecta el repositorio directamente en **Vercel** o **Netlify**.
