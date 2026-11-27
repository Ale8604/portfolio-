# Portafolio · Alejandro Sotelo

Portafolio personal: desarrollador Full-Stack con enfoque en Cloud y DevOps.

## Tecnologías

- React 18 + Vite
- CSS propio (sin frameworks), con variables de diseño en `src/styles/global.css`
- react-icons y EmailJS para el formulario de contacto

## Correrlo en local

```bash
npm install
npm run dev       # http://localhost:3300
npm run build     # versión de producción en /dist
npm run preview   # sirve /dist para revisarla
```

## Estructura

```
src/
├── components/   # Navbar, Hero, Marquee, About, Projects, Stack, Contact, Footer
├── data/
│   ├── projects.js   # lista de proyectos (agregar o editar aquí)
│   └── profile.js    # nombre, redes, stack y credenciales públicas de EmailJS
├── hooks/        # useReveal (entrada al hacer scroll) y useSpotlight (luz que sigue al mouse)
├── assets/       # capturas de los proyectos
└── styles/       # estilos globales
```

Para agregar un proyecto basta con sumar un objeto en `src/data/projects.js`.
