# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Dos públicos por igual:
- Reclutadores y equipos técnicos que evalúan a Alejandro para un puesto Full-Stack o Cloud/DevOps, normalmente en pocos minutos y a menudo desde LinkedIn o un enlace en el CV.
- Dueños de negocio que buscan a alguien para construir una tienda en línea, un sistema interno o una automatización; no necesariamente técnicos.

## Product Purpose
Portafolio personal de Alejandro Sotelo. Debe hacer que el visitante entienda en segundos su perfil combinado Full-Stack + Cloud, mostrar los proyectos reales como prueba y llevarlo a escribirle por el formulario de contacto.

## Positioning
La combinación poco común: construye la aplicación (interfaz, API, base de datos, panel) y también la infraestructura que la sostiene en AWS (Terraform, recuperación ante desastres entre regiones, automatización con Step Functions y Lambda). Proyectos en producción, no solo ejercicios.

## Operating Context
Se visita desde escritorio y móvil, en español. Desplegado en Vercel. El contacto llega por EmailJS al correo de Alejandro; también enlaza a GitHub, LinkedIn e Instagram.

## Capabilities and Constraints
- React 18 + Vite, sin framework de estilos; CSS propio en `src/styles/global.css`.
- El formulario de contacto (EmailJS, validación, borrador en localStorage, campo trampa anti-spam) se conserva tal como funciona.
- Los datos de perfil y proyectos viven en `src/data/profile.js` y `src/data/projects.js`.
- Libertad total en lo visual; los textos pueden reescribirse siempre que los hechos sigan siendo verdaderos.

## Evidence on Hand
- Capturas reales de proyectos en `src/assets/projects/` (BlaBla Store, Click Tech, Terralicores y los primeros proyectos 2022–2023).
- Proyectos con repositorio público: AWS Disaster Recovery, Alsot Automatization, Infraestructura AWS con Terraform y los primeros proyectos.
- BlaBla Store en producción: https://blablastoreca.com
- No hay testimonios, clientes nombrados, métricas de negocio ni certificaciones: no inventarlos.

## Product Principles
- Mostrar el perfil doble (app + nube) antes que cualquier otra cosa.
- Probar con proyectos reales en lugar de afirmar.
- Que tanto un reclutador técnico como un dueño de negocio entiendan qué hace y cómo contactarlo.
- Contacto siempre a mano y fácil.
