# PROJECT_CONTEXT.md — LabCAMPEZ

## 1. Propósito y resumen
Sitio web oficial de **Lab-CAMPEZ · Agile Tech Solutions** (Alajuela, Costa Rica), orientado a presentar sus servicios de desarrollo, plataformas digitales y canales de contacto directo (WhatsApp y correo electrónico).

**Stack técnico:**
- **Frontend:** React 19 + Vite 8 + Tailwind CSS v4 + Framer Motion + Lucide React + Canvas Confetti.
- **Despliegue:** Vercel (`vercel.json` configurado para SPA con Vite).

---

## 2. Mapa de arquitectura
- [index.html](file:///d:/Proyectos/LabCAMPEZ/index.html) — Documento HTML raíz.
- [package.json](file:///d:/Proyectos/LabCAMPEZ/package.json) — Dependencias y scripts (`dev`, `build`, `preview`).
- [vercel.json](file:///d:/Proyectos/LabCAMPEZ/vercel.json) — Configuración de rewrites para SPA en Vercel.
- [src/main.jsx](file:///d:/Proyectos/LabCAMPEZ/src/main.jsx) — Punto de entrada de React.
- [src/App.jsx](file:///d:/Proyectos/LabCAMPEZ/src/App.jsx) — Composición principal de la landing page pública.
- [src/data/companyData.js](file:///d:/Proyectos/LabCAMPEZ/src/data/companyData.js) — Datos de marca, servicios, plataformas y contacto.
- **Componentes (`src/components/`):**
  - `IntroSplash.jsx` — Pantalla inicial de introducción con logo.
  - `TechBackground.jsx` — Fondo ambiental animado.
  - `Navbar.jsx` — Barra de navegación superior.
  - `Hero.jsx` — Sección principal de bienvenida.
  - `Services.jsx` — Sección de servicios.
  - `PlatformsSection.jsx` — Catálogo de plataformas y soluciones.
  - `WhyUs.jsx` — Propuesta de valor / metodología.
  - `ContactSection.jsx` — Sección de contacto directo.
  - `Footer.jsx` — Pie de página con enlaces de navegación y contacto oficial.
- `public/brand/lab-campez/` — Recursos gráficos y logotipos oficiales de la marca.

---

## 3. Estado actual
- **Listo:**
  - Landing page pública completa (splash, hero, servicios, plataformas, propuesta de valor, contacto y footer).
  - Sin paneles administrativos ni endpoints de autenticación expuestos en el sitio web.
  - Compilación de producción (`npm.cmd run build`) verificada y funcional.
- **En progreso / Pendiente:**
  - Ninguno por el momento.

---

## 4. Bitácora de cambios recientes
- **2026-12-10:**
  - Integrado canal oficial de Instagram (`@lab_campez`) con enlace directo y código QR interactivo en [ContactSection.jsx](file:///d:/Proyectos/LabCAMPEZ/src/components/ContactSection.jsx) y acceso rápido en [Footer.jsx](file:///d:/Proyectos/LabCAMPEZ/src/components/Footer.jsx), guardando la imagen en `public/brand/lab-campez/instagram-qr.jpg`.
  - Eliminado por completo el Panel Maestro de administración (`AdminMasterPanel.jsx`), el acceso desde [Footer.jsx](file:///d:/Proyectos/LabCAMPEZ/src/components/Footer.jsx) y la ruta `#admin` en [App.jsx](file:///d:/Proyectos/LabCAMPEZ/src/App.jsx).
  - Eliminado el endpoint de autenticación (`api/admin-auth.js`) y la plantilla `.env.example`, dejando únicamente la página web pública.
  - Creado `PROJECT_CONTEXT.md` siguiendo la metodología del skill `/base` para mantener trazabilidad y lectura rápida del proyecto.
