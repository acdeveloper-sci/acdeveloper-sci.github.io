# acscicomp.com — Roadmap & TODO
**Adolfo J. Cardozo S. — AC Scientific Computing**
*Última actualización: 06 Dic 2026*

---

## ✅ Completado

### Infraestructura
- [x] Dominio `acscicomp.com` en Cloudflare DNS → GitHub Pages
- [x] SSL automático vía Cloudflare
- [x] Repo `acdeveloper-sci.github.io` con estructura organizada (`assets/css`, `assets/js`, `assets/img`)
- [x] Subdominio `snake-game.acscicomp.com` funcionando
- [x] Email Routing Cloudflare: `acardozos@acscicomp.com` → correo personal

### Diseño y sistema visual
- [x] Paleta dark/light con CSS variables completas
- [x] Tipografía Space Grotesk (400/500/700)
- [x] Toggle dark/light: detección OS + override manual (localStorage)
- [x] Logo original de Adolfo J. Cardozo S. integrado en navbar
- [x] CSS filter para logo en dark mode (brightness/saturate)
- [x] Responsive: mobile vertical, landscape, tablet, desktop
- [x] Breakpoints navbar: theme-btn oculto <500px, lang-btn oculto <400px
- [x] `white-space: nowrap` en `.cta-nav` y `.lang-btn`
- [x] Scroll reveal, typewriter en hero, reduced-motion respetado
- [x] `DESIGN.md` con sistema completo + filosofía del logo

### Contenido
- [x] Hero con tags, headline, subtítulo, CTAs
- [x] 7 servicios incluyendo Legacy Code Modernization
- [x] Descripción Numerical Modeling ampliada (no solo hidráulica)
- [x] 3 proyectos reales: acfortformat (PyPI), envscout, Snake Game
- [x] About con diferenciador real ("not an engineer who learned to program...")
- [x] "Nearly five decades" en hero, about y stats
- [x] ScD / doctoral researcher mencionado
- [x] IAHR member since 2010 + peer reviewer Journal of Hydroinformatics
- [x] Stack completo incluyendo Fortran/C++/Rust
- [x] Contact: Fiverr, LinkedIn, GitHub, email
- [x] Botón EN/ES visible pero inactivo (pendiente implementación) → activado en Oct 2026

### Contenido y funcionalidad (Oct 2026)
- [x] Portfolio `/portfolio_acdeveloper/` enlazado en navbar y sección Projects
- [x] EN/ES bilingüe con sistema `data-i18n` — idioma guardado en `localStorage`
- [x] `theme-init.js` — aplica tema e idioma antes del primer render (sin flash)
- [x] Botón lang-toggle activo con indicador visual del idioma activo (color acento)
- [x] `README.md` actualizado con estructura real del repo

### Buenas prácticas aplicadas
- [x] `noreferrer` en todos los links externos
- [x] `defer` en JS
- [x] Fuente Space Grotesk alojada en el repo (woff2 + `@font-face`, `font-display: swap`, preload, respaldo con métricas ajustadas) — sin peticiones a Google
- [x] `<main>` como punto de referencia principal (accesibilidad); skip link apunta a `#main`
- [x] Favicons PNG livianos + `apple-touch-icon`; imagen OG de 600 px (antes 1,3 MB)
- [x] Open Graph completo (LinkedIn, WhatsApp)
- [x] Twitter/X card
- [x] Canonical URL
- [x] Favicon SVG + PNG
- [x] Skip link de accesibilidad
- [x] `aria-label` en botones
- [x] Media query landscape móvil

---

## 🔴 Pendiente — Alta prioridad

### Master Profile
- [ ] **Completar secciones pendientes** del `AJCS_Master_Profile_Reference_v1.2b.md` — chat dedicado
- [ ] **Segunda revisión de contenido** de `acscicomp.com` con Master Profile completo
- [ ] **Inventario de proyectos** desde D:\workspace (424GB, 150+ dirs) — insumo para `/projects` y el Master Profile

---

## 🟡 Pendiente — Media prioridad

### SEO y presencia digital
- [ ] **Google Search Console** — registrar `acscicomp.com` (movido a alta prioridad)
- [ ] **Cloudflare Analytics** — activar
- [ ] **Registrar sitio en ResearchGate** con link a `acscicomp.com`
- [ ] **Actualizar LinkedIn** — agregar `acscicomp.com` en campo "Sitio web" del perfil
- [x] **Fiverr** — no permite links externos por políticas de uso; no aplica

### acscicomp.com — reestructura (después del Master Profile)
- [x] **Hero Opción C implementada** — H1 "Adolfo J. Cardozo S." + línea "AC Scientific Computing" en acento
- [x] **`<title>` actualizado** — "Adolfo J. Cardozo S. — Scientific Computing & AI | AC Scientific Computing"
- [ ] **Trust Strip** — franja de credenciales debajo del hero (IAHR, NVIDIA, peer reviewer, ~5 décadas); implementar después del Master Profile
- [x] **Implementar EN/ES bilingüe**
- [ ] **Página `/about`** — bio completa + CV descargable
- [ ] **Página `/services`** — casos de uso reales, profundidad por servicio
- [ ] **Página `/projects`** — inventario real
- [ ] **Página `/publications`** — papers, congresos, contribuciones técnicas
- [ ] **Bloque ACAI en footer** — "ACAI Engineering IA — empresa fundada por Adolfo J. Cardozo S."
- [ ] **Revisar agrupación de servicios** — HPC como servicio propio, Numerical Modeling más amplio

### Rendimiento — PageSpeed Insights (medido 06 Dic 2026)
Línea base móvil: Rendimiento 87 · Accesibilidad 90 · Recomendaciones 100 · SEO 100. FCP/LCP 1,5 s, TBT 0 ms, **CLS 0,242** (única métrica fuera de verde).
- [x] Fuente local + `<main>` + favicons livianos (ver "Buenas prácticas aplicadas")
- [x] Arreglos alineados con el portafolio (07 Dic): `unicode-range` y `system-ui` en la pila de fuentes; `i18n-pending` (la página no se pinta en inglés antes de pasar a español); tema del sistema aplicado antes del primer pintado; reserva de altura de la máquina de escribir a 320 px; logo del menú en PNG de 96 px (−208 KB) y sin favicon SVG; tokens `--btn-bg`, `--tag-muted`, `--accent2` claro `#0e7490`; `aria-label` del botón de idioma y del logo; enlaces dentro de párrafos subrayados
- [x] Medición local (Lighthouse móvil, sin latencia de red): 100 / 100 / 100 / 100, CLS 0,008; axe WCAG 2.1 AA: 0 problemas en claro/oscuro × EN/ES
- [ ] Volver a medir móvil y escritorio tras publicar estos cambios (anotar resultados aquí)
- [ ] CLS: si PageSpeed sigue marcando > 0,1 tras publicar, abrir "Causantes del cambio de diseño" y compartirlo
- [ ] Caché: GitHub Pages fija 10 min; alargar con regla de Cloudflare (Browser Cache TTL / Cache Rules) para `/assets/*`
- [ ] Decidir sobre el script de ofuscación de correos de Cloudflare (`email-decode.min.js`): quitarlo implica exponer el correo a scrapers
- [ ] El SVG del logo (~205KB) ya no se descarga en la página; sigue pendiente el redibujado limpio en Inkscape para tener una versión vectorial liviana

### Logo
- [ ] **Redibujar SVG limpio** en Inkscape desde JPG original
  - Versión filled (~5-10 paths, <5KB, soporta `currentColor`)
  - Versión outline (solo trazado de borde)
  - Reemplaza el SVG actual de ~205KB/327 paths

### Claude Design
- [ ] **Explorar Claude Design** con el `DESIGN.md` actual
- [ ] Actualizar `DESIGN.md` si Master Profile genera cambios en identidad visual

---

## 🟢 Pendiente — Largo plazo

### Otros sitios del ecosistema
- [ ] **`academic.acscicomp.com`** — Jekyll + al-folio, cuenta `ac-unefm`
  - Publicaciones en BibTeX, CV, proyectos académicos, blog técnico
- [x] **Sitio personal** — `fitocardozo.com` (dominio independiente) — hobbies, actividades personales, Bitácora/blog — en desarrollo, pocas partes pendientes
- [ ] **Subdominio ACAI Engineering IA** — provisional hasta adquirir dominio propio
  - Referencia: borrador en `acai-engineering-ia.lovable.app`

### ACAI Engineering IA (empresa futura)
- [ ] **Adquirir `acaieng.com`** cuando el emprendimiento lo justifique
- [ ] **Sitio completo** con identidad propia y Design System separado
- [ ] **Registro de marca del logo** si se formaliza como empresa

---

## 📝 Notas y decisiones tomadas

### Arquitectura de hosting
```
acscicomp.com                  → GitHub Pages (acdeveloper-sci.github.io) ✅
├── portfolio_acdeveloper/     → GitHub Pages (acdeveloper-sci/portfolio) ✅
├── snake-game.acscicomp.com   → GitHub Pages (AC-Unefm/snake-game) ✅

fitocardozo.com                → GitHub Pages (acardozos.github.io) ✅
                                  dominio asignado a la cuenta personal → toda GitHub Page
                                  de esa cuenta sale bajo fitocardozo.com como ruta
                                  hobbies, actividades personales, Bitácora (blog)

academic.acscicomp.com         → pendiente — GitHub Pages (ac-unefm.github.io)
[empresa].acscicomp.com        → pendiente — GitHub Pages (acai-engineering-ia repo)
acaieng.com                    → futuro, cuando el emprendimiento lo justifique

DNS acscicomp.com + fitocardozo.com → Cloudflare ✅
```

### Estrategia de identidad y naming (decidido 16 Jul 2026)
- **Marca personal principal:** `Adolfo J. Cardozo S.` — para SEO, publicaciones, congresos, contextos académicos
- **Marca de servicios:** `AC Scientific Computing` — vehículo comercial y operativo
- **Firma combinada:** `Adolfo J. Cardozo S. | AC Scientific Computing`
- **ACAI Engineering IA:** empresa independiente fundada por Adolfo J. Cardozo S. — identidad separada, no un alias
- **Diferenciación de nombre:** usar siempre "Adolfo J. Cardozo S." (con iniciales) para distinguir del Prof. Adolfo F. Cardozo B. (Venezuela, Agroindustria)
- **Nicknames con "s":** `acardozos`, `ajcs.*` — firma de unicidad en plataformas digitales

### Identidad profesional
- **Organización:** `AC Scientific Computing`
- **Email profesional:** `acardozos@acscicomp.com`
- **Fiverr:** `fiverr.com/acardozos` (username permanente, no se puede cambiar)
- **NVIDIA Developer Program:** member since 2019, rol actualizado a "Research: Non-Academic"

### Stack del sitio
- HTML/CSS/JS puro — sin framework, sin build step
- Para escalar a blog/i18n: migrar a Astro en Cloudflare Pages
- `academic.acscicomp.com`: Jekyll + al-folio (nativo en GitHub Pages)

### Caché
- Cada push de CSS/JS/img → hacer **Purge Everything** en Cloudflare si no se refleja
- Alternativa futura: versionado de assets (`main.css?v=N`)

### Logo
- Origen: boceto a mano (Paint) + refinamiento con IA + conversión a SVG
- Simbología: Piscis/dualidad, dinámica de fluidos, caos ordenado, Enso japonés
- SVG actual: ~205KB, 327 paths (conversión raster) — se conserva como archivo fuente; la página usa un PNG de 96 px
- Pendiente: redibujado limpio en Inkscape

### Sitios descartados
- `acdev.lovable.app` — descartado: identidad incorrecta, proyectos inventados
- `acai-engineering-ia.lovable.app` — útil como referencia conceptual para ACAI Engineering IA
