# Portafolio — Lino Enrique Sánchez Bernal

Sitio estático en HTML, CSS y JavaScript puro listo para publicarse en **Cloudflare Pages** con HTTPS automático y gratuito.

## Archivos

- `index.html`: estructura del sitio (inicio, proyectos, experiencia, educación y contacto sin exponer datos personales).
- `styles.css`: estilos con hero fotográfico monocromo, acentos azul cobalto profesional y secciones limpias.
- `hero-bg.jpg`: fotografía monocroma de fondo para el hero.
- `app.js`: catálogo de proyectos (`PROJECTS`), filtros, modal de detalle, menú móvil y validación del formulario de contacto.
- `favicon.svg`: icono del sitio.
- `_headers`: cabeceras básicas de seguridad para Cloudflare Pages.

## Cómo verlo en local

```bash
cd /home/lino/Proyectos/portafolio
python3 -m http.server 8080
```

Luego abre `http://localhost:8080`.
