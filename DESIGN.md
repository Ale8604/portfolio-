---
name: Alejandro Sotelo — Portafolio
description: Testigo de perforación; un perfil Full-Stack + Cloud leído como columna estratigráfica, de la interfaz a la roca madre.
colors:
  paper: "#efe7d6"
  paper-hi: "#f7f2e8"
  paper-field: "#fbf8f1"
  ink: "#26292b"
  ink-soft: "#55534d"
  ink-line: "rgba(38, 41, 43, 0.18)"
  sand: "#d6b47c"
  clay: "#a5603d"
  slate: "#6b787c"
  basalt: "#2b2f31"
  ground-sand: "#e8dabd"
  ground-clay: "#eadbc8"
  ground-slate: "#384043"
  ground-basalt: "#1d2021"
  on-dark: "#efe7d6"
  on-dark-soft: "#c9c1b1"
  on-dark-line: "rgba(239, 231, 214, 0.22)"
  signal: "#b93d12"
  signal-deep: "#a3340f"
  signal-light: "#f08a5d"
  ok: "#3f7d4a"
  error: "#b3261e"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(52px, 7vw, 96px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(36px, 5vw, 64px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(26px, 2.4vw, 32px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  lede:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(21px, 2.1vw, 28px)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.005em"
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.06em"
  scale:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tnum"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  r: "4px"
  fine: "2px"
spacing:
  gutter: "24px"
  gutter-mobile: "16px"
  container: "1240px"
  nav-h: "68px"
  gauge: "64px"
  section-y: "clamp(88px, 10vw, 144px)"
  card-gap: "28px"
components:
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.paper-hi}"
    typography: "{typography.ui}"
    rounded: "{rounded.r}"
    padding: "14px 22px"
  button-signal-hover:
    backgroundColor: "{colors.signal-deep}"
    textColor: "{colors.paper-hi}"
  button-ink:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.r}"
    padding: "14px 22px"
  button-ink-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  link-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "10px 14px"
  link-solid:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.paper-hi}"
    rounded: "{rounded.r}"
    padding: "10px 14px"
  project-card:
    backgroundColor: "{colors.paper-hi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "28px 30px 30px"
  core:
    backgroundColor: "{colors.paper-hi}"
    rounded: "{rounded.fine}"
    height: "36px"
  filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "11px 16px"
  topic-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "9px 14px"
  topic-chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.paper-field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "13px 14px"
  form-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    padding: "32px"
  gauge:
    backgroundColor: "{colors.paper}"
    width: "64px"
  gauge-readout:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.paper-hi}"
    rounded: "{rounded.fine}"
---

# Design System: Alejandro Sotelo — Portafolio

## Overview

**Creative North Star: "El testigo de perforación"**

La página es una perforación. Un perfil Full-Stack + Cloud se dibuja como una columna estratigráfica de servicio geológico: la interfaz en la superficie, la API y los datos debajo, la infraestructura en AWS como roca madre. Todo el sistema sale de ese papel de levantamiento: fondo de papel crema, tinta basalto, cuatro sedimentos planos con su simbología litológica (puntos, rayas, líneas, uves) y una sola señal naranja que solo aparece donde hay acción o donde está el taladro.

Las secciones son estratos que se oscurecen al bajar (papel, arena, arcilla, pizarra, basalto), y un medidor de profundidad fijo en el borde izquierdo convierte el scroll en metros perforados. Cada proyecto lleva un testigo: una barra de cuatro capas que dice qué partes del stack atraviesa. La profundidad visual nunca viene de sombras ni degradados; viene de capas planas superpuestas, bordes de tinta de 1.5px y el cambio de tono del suelo. Los números son unidades físicas (metros, años, conteos), no métricas de vanidad.

El tono es de plano técnico rotulado con claridad: denso, legible, de esquinas casi rectas. La metáfora nunca reemplaza la palabra normal; cada capa dice qué es en lenguaje llano para que un dueño de negocio la entienda igual que un reclutador técnico.

**Key Characteristics:**
- Papel de levantamiento (#efe7d6) y tinta basalto como base; secciones teñidas como estratos que se oscurecen hacia la roca madre.
- Cuatro sedimentos fijos con simbología litológica, siempre en el mismo orden: Interfaz (arena), API (arcilla), Datos (pizarra), Nube (basalto).
- Un único naranja de señal para acciones, foco, selección y el taladro.
- Profundidad por superposición plana y bordes de tinta; sin sombras de elevación, sin degradados.
- Archivo para titulares, botones y escalas; Public Sans para lectura y rótulos en mayúsculas.
- Movimiento geológico: sedimentación una sola vez al cargar, testigos que se perforan al entrar en pantalla.

## Colors

Una paleta de papel, sedimento y tinta, con una sola señal caliente.

### Primary
- **Naranja de señal** (signal): el único color de acción. Botón principal, enlace «Ver en vivo», contorno de foco, selección de texto, cursor de escritura, la línea y la lectura del taladro, el apellido del hero. Pasa a **Señal profunda** (signal-deep) en hover. Sobre estratos oscuros se usa **Señal clara** (signal-light) para texto de acento, como en el titular de contacto.

### Secondary: sedimentos
Los cuatro sedimentos representan las capas del stack y no se usan con otro significado.
- **Arena** (sand): Interfaz. Banda superior de la columna, testigos, muestra de pilar, icono de envío exitoso.
- **Arcilla** (clay): API.
- **Pizarra** (slate): Datos.
- **Basalto** (basalt): Nube. También el fondo de las portadas de código y de flujo.

Cada sedimento se aplica junto a su trama litológica (`--litho-interfaz`, `--litho-api`, `--litho-datos`, `--litho-nube`): la trama es parte del color, no un adorno opcional.

### Tertiary: suelos de sección
Tonos de fondo de los estratos de página, más suaves (claros) o más hondos (oscuros) que los sedimentos.
- **Suelo arena** (ground-sand): sección Sobre mí.
- **Suelo arcilla** (ground-clay): sección Proyectos.
- **Suelo pizarra** (ground-slate): sección Stack, con texto on-dark.
- **Suelo basalto** (ground-basalt): Contacto y pie, con texto on-dark.

### Neutral
- **Papel de levantamiento** (paper): fondo de página, barra de navegación al hacer scroll, medidor, tarjeta del formulario.
- **Papel alto** (paper-hi): superficie de tarjetas de proyecto y texto sobre la señal.
- **Papel de campo** (paper-field): fondo de los campos de formulario.
- **Tinta basalto** (ink): texto, todos los bordes estructurales, estado activo de filtros y temas.
- **Tinta suave** (ink-soft): texto secundario, metadatos, profundidades.
- **Línea de tinta** (ink-line): divisores finos dentro de una capa.
- **Sobre oscuro** (on-dark), **sobre oscuro suave** (on-dark-soft), **línea sobre oscuro** (on-dark-line): los equivalentes de tinta en estratos pizarra y basalto.
- **Correcto** (ok) y **error** (error): solo para el punto de disponibilidad y la validación del formulario.

### Named Rules
**The One Signal Rule.** El naranja de señal marca acción o profundidad actual, nada más. Si un elemento no se pulsa, no recibe foco ni es el taladro, no es naranja.

**The Fixed Strata Rule.** Arena, arcilla, pizarra y basalto significan Interfaz, API, Datos y Nube, en ese orden de arriba abajo, siempre con su trama. No se reutilizan como colores decorativos de categoría.

## Typography

**Display Font:** Archivo (con Arial Narrow, sans-serif), variable 100–900, autoalojada en `/public/fonts`.
**Body Font:** Public Sans (con system-ui, sans-serif), variable 100–900, autoalojada.
**Label/Mono Font:** ui-monospace (SFMono-Regular, Menlo, Consolas) solo en las portadas de código.

**Character:** Archivo, apretado y de peso extra, da los titulares de plano y las cifras de escala; Public Sans, neutra y de oficina pública, carga la lectura y los rótulos en mayúsculas.

### Hierarchy
- **Display** (800, clamp(52px, 7vw, 96px), 0.92): solo el nombre del hero. El titular de contacto usa la misma voz a clamp(44px, 6vw, 88px), 0.95.
- **Headline** (800, clamp(36px, 5vw, 64px), 1.05, máx. 17ch): títulos de sección, escritos como frase completa.
- **Title** (800, clamp(26px, 2.4vw, 32px), 1.05): títulos de proyecto; el proyecto destacado sube a clamp(32px, 3.4vw, 44px). Títulos menores de 21–26px (pilares, primeros proyectos, formulario).
- **Lede** (600, clamp(21px, 2.1vw, 28px), 1.25): la tesis del hero y la frase grande de Sobre mí, en Archivo.
- **Body** (400, 17px, 1.6): texto corrido en Public Sans; párrafos a 44–60ch.
- **UI** (700, 16px, 1): botones y enlaces de acción en Archivo; 14–15px en enlaces de proyecto, chips y redes.
- **Label** (700, 11–12px, 0.06–0.08em, mayúsculas): rótulos de ficha, cajetín, testigo, medidor y metadatos de proyecto, en Public Sans.
- **Scale** (600, 12–15px, tabular-nums): profundidades en metros, años, contadores, numeración de pasos; en Archivo con cifras tabulares.

### Named Rules
**The Physical Numbers Rule.** Toda cifra visible es una unidad de escala (metros, años, número de testigo, caracteres restantes) y se compone con `font-variant-numeric: tabular-nums`. No hay contadores de vanidad.

**The Sans Caps Rule.** Los rótulos en mayúsculas van en Public Sans, nunca en Archivo, para mantener el espaciado parejo a 11–12px.

## Layout

Contenedor único de 1240px con márgenes de 24px por lado (16px por debajo de 480px). En escritorio (≥1100px) el cuerpo cede 64px a la izquierda para el medidor de profundidad fijo y la navegación de 68px de alto se desplaza con él.

El hero ocupa toda la altura de la ventana en una rejilla 5fr / 7fr: a la izquierda la columna estratigráfica (min(68svh, 600px)) con escala en metros, leyenda y pie de roca madre; a la derecha nombre, tesis, párrafo y acciones. Sobre mí usa 7fr / 5fr (texto y ficha) con tres pilares debajo; Proyectos, una rejilla de dos columnas con el primero a ancho completo y la portada a la izquierda (1.35fr / 1fr), seguida de una rejilla de tres para los primeros proyectos; Stack, una columna de capas de tres pistas (112px, banda; 160–240px, título; resto, herramientas); Contacto, dos mitades.

Las secciones se separan con un relleno vertical de clamp(88px, 10vw, 144px) y un borde superior de tinta de 1.5px. Separaciones internas habituales: 28px entre tarjetas, 40px entre pilares y bloques, 56px bajo títulos de sección.

Puntos de corte: 1100px (aparece el medidor), 1020px (todo pasa a una columna; la columna estratigráfica del hero se oculta y su lugar lo toma el testigo de 4 capas bajo la tesis), 800px (menú móvil desplegable, una columna de proyectos, filtros en rejilla de 2), 480px (márgenes de 16px, ficha apilada).

## Elevation & Depth

El sistema es plano. La profundidad se expresa con tres recursos: superposición de capas planas (tarjeta de papel alto sobre suelo de arcilla, formulario de papel sobre basalto), bordes de tinta de 1.5px que recortan cada capa y el oscurecimiento progresivo del suelo de sección hacia la roca madre. No hay sombras de elevación ni degradados.

`box-shadow` aparece solo como línea o anillo funcional, nunca como sombra proyectada:
- **Subrayado activo** (`inset 0 -2px 0 var(--signal)`): enlace de navegación activo en escritorio.
- **Anillo de foco de campo** (`0 0 0 3px rgba(185, 61, 18, 0.28)`): campos del formulario enfocados.

### Named Rules
**The Papercut Rule.** Una capa se separa de la de abajo por tono y por un borde de tinta, nunca por una sombra difusa o un desenfoque.

## Shapes

Esquinas casi rectas: 4px (`--r`) en botones, tarjetas, campos, chips, filtros, capturas y cajetín; 2px en las piezas pequeñas de rotulación (testigo, pasos de flujo, rótulos del medidor, lectura del taladro, muestras). Los únicos círculos son el punto de estado y el spinner.

Los bordes son el material: 1.5px de tinta para el contorno de cada capa y cada control, 1px para divisiones internas (segmentos del testigo, filas de la ficha) y la línea de tinta translúcida para divisores secundarios. Las bandas de sedimento son rectángulos planos con su trama SVG en mosaico. Los recortes (`clip-path: inset`) son la forma del movimiento: las capas se depositan de abajo arriba y los testigos se perforan de izquierda a derecha.

## Components

### Buttons
Directos, de plano técnico, con presión táctil.
- **Shape:** esquinas casi rectas (4px), borde de 1.5px, Archivo 700 a 16px.
- **Señal (principal):** fondo de señal con texto papel alto, 14px 22px. Una por vista como mucho (Ver proyectos, Enviar).
- **Tinta (secundario):** transparente con borde del color del texto; en hover se rellena de tinta con texto papel.
- **Hover / Focus:** hover a señal profunda en 200ms; el icono de flecha baja 2px en punteros finos; `:active` escala a 0.97 en 160ms con `cubic-bezier(0.23, 1, 0.32, 1)`; foco con contorno de 2px de señal y desfase de 3px.
- **Pequeño:** 10px 16px a 15px.

### Enlaces de proyecto
- **Contorno:** borde de tinta 1.5px, 10px 14px, Archivo 700 a 14px; en hover se rellena de tinta.
- **Sólido:** «Ver en vivo» en señal, hover a señal profunda.
- **Atenuado:** «Repo privado», borde discontinuo y tinta suave; no es interactivo.

### Chips (temas del formulario y herramientas)
- **Style:** temas con borde de línea de tinta 1.5px, 9px 14px, 14px 600; herramientas del Stack con borde on-dark-line e icono en on-dark-soft.
- **State:** el tema seleccionado se rellena de tinta con texto papel; el foco del input oculto se muestra en el chip con el contorno de señal.

### Filtros de proyectos
Grupo segmentado con un único borde de tinta de 1.5px y divisiones verticales; el filtro activo se rellena de tinta. En móvil pasa a rejilla de dos por dos.

### Cards / Containers
- **Corner Style:** 4px.
- **Background:** papel alto sobre el suelo de arcilla; el formulario, papel sobre basalto.
- **Shadow Strategy:** ninguna (ver Elevation & Depth).
- **Border:** tinta 1.5px; la portada se separa del cuerpo con otro borde de 1.5px.
- **Internal Padding:** 28px 30px 30px (24px 22px en móvil); formulario 32px (22px en móvil).
- **Portadas:** captura real recortada desde arriba a 16:9, o, sin captura, una portada de flujo (pasos numerados en papel sobre basalto con trama de nube) o de código (monoespaciada sobre basalto con nombre de archivo en arena).

### Inputs / Fields
- **Style:** fondo papel de campo, borde de 1.5px en tinta al 35%, 4px, 13px 14px, Public Sans 16px; icono a la izquierda en tinta suave.
- **Focus:** borde de tinta y anillo de señal translúcido de 3px.
- **Error / Disabled:** borde e icono en error, mensaje de error a 14px bajo el campo; alerta de envío con borde de error y fondo de error al 7%. El botón de envío deshabilitado baja a 0.7 de opacidad con cursor de progreso.

### Navigation
- **Style:** barra fija de 68px, transparente arriba; al hacer scroll pasa a papel con borde inferior de tinta. Marca de cuatro barras de sedimento junto al nombre.
- **States:** enlaces en Public Sans 600 a 15px y tinta suave; hover a tinta; activo con subrayado de señal de 2px.
- **Mobile:** por debajo de 800px, botón de menú de 44px con borde de tinta; el menú baja desde la barra (opacidad y 6px de traslación, 250ms), enlaces de 20px separados por líneas, activo en señal.

### Medidor de profundidad (componente firma)
Riel fijo de 64px en el borde izquierdo (≥1100px), con borde derecho de tinta. Cada sección es un segmento proporcional a su altura real, teñido con su sedimento y trama, y con su nombre en rótulo vertical sobre papel (hover: tinta). El taladro es una línea de señal de 3px que baja con el scroll y lleva la lectura en metros (`−000 m`, Archivo 700 a 11px, cifras tabulares). Es navegación real: cada segmento enlaza a su sección.

### Testigo de perforación (componente firma)
Barra de 36px dividida en cuatro segmentos (Interfaz, API, Datos, Nube) con borde de tinta y radio de 2px. Las capas que el proyecto toca muestran su sedimento con trama; las que no, quedan en papel alto con el nombre en tinta suave (`ink-soft`), sin tachar. Al entrar en pantalla (umbral 0.35, una sola vez) cada capa se revela de izquierda a derecha con `clip-path` en 600ms y 110ms de escalonado.

### Columna estratigráfica del hero
Cuatro filas proporcionales a su espesor en metros: profundidad a la izquierda, banda de sedimento entre bordes de tinta y leyenda con nombre y tecnologías. Las bandas se depositan de abajo arriba al cargar (700ms, 120ms de escalonado) y las leyendas se asientan después (600ms, 6px). Termina en el pie «Roca madre».

### Cajetín del pie
El pie es el cajetín de un plano: cuatro celdas (Autor, Perfil, Hoja, Enlaces) con rótulos en mayúsculas y bordes on-dark-line sobre basalto.

## Do's and Don'ts

### Do:
- **Do** reservar el naranja de señal (#b93d12) para acciones, foco, selección y el taladro; usar signal-light (#f08a5d) cuando el acento cae sobre un suelo oscuro.
- **Do** aplicar cada sedimento con su trama litológica y en el orden fijo Interfaz, API, Datos, Nube.
- **Do** separar capas con bordes de tinta de 1.5px y cambio de tono, y dividir dentro de una capa con 1px o la línea de tinta.
- **Do** componer toda cifra como unidad física con cifras tabulares.
- **Do** rotular cada capa también en lenguaje llano (qué tecnologías, qué hace).
- **Do** limitar el movimiento a sedimentación y perforación de una sola vez, con `cubic-bezier(0.23, 1, 0.32, 1)`, y anularlo con `prefers-reduced-motion`.
- **Do** mantener 4px de radio en controles y contenedores, 2px en piezas de rotulación.

### Don't:
- **Don't** usar sombras proyectadas, desenfoques ni degradados para dar profundidad; `box-shadow` solo como anillo o subrayado funcional.
- **Don't** usar el naranja de señal para decoración, categorías o fondos de sección.
- **Don't** reutilizar arena, arcilla, pizarra o basalto como colores de categoría ajenos a las capas del stack.
- **Don't** volver al hero centrado sobre una fila de tarjetas ni al tema oscuro con acento neón.
- **Don't** mostrar métricas, clientes o testimonios que no existan; los números son escala, no prueba social.
- **Don't** componer rótulos en mayúsculas en Archivo; van en Public Sans.
