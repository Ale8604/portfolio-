import deezer from "../assets/projects/deezer.webp";
import wheelOfDoom from "../assets/projects/wheel-of-doom.webp";
import cryptos from "../assets/projects/cryptos.webp";
import sabujcha from "../assets/projects/sabujcha.webp";
import ainoaCaps from "../assets/projects/ainoa-caps.webp";
import blablaStore from "../assets/projects/blabla-store.webp";
import tetris from "../assets/projects/tetris.webp";

/**
 * category:
 *  - "fullstack": aplicaciones web de punta a punta
 *  - "cloud": infraestructura, automatización y DevOps
 *  - "inicios": primeros proyectos (2022–2023)
 *
 * demo / repo: déjalos en null si no hay enlace público.
 * private: true muestra la etiqueta "Repositorio privado".
 *
 * Portada de los proyectos destacados (se usa la primera que exista):
 *  - image: captura real del proyecto
 *  - flow: pasos de un flujo, se dibuja como pipeline
 *  - code: fragmento de código ilustrativo, se muestra en una ventana de editor
 */
export const projects = [
  {
    id: "blabla-store",
    title: "BlaBla Store",
    category: "fullstack",
    year: 2026,
    summary:
      "Tienda en línea en producción con dominio propio: catálogo, carrito, pedidos por WhatsApp y panel de administración para gestionar productos y fotos.",
    highlights: [
      "API REST con Express 5 y Prisma sobre PostgreSQL (Supabase)",
      "Fotos optimizadas a WebP en varios tamaños con sharp",
      "SEO, sitemap y seguridad con helmet y rate limiting",
    ],
    stack: ["React", "Vite", "Express", "Prisma", "PostgreSQL", "Supabase"],
    image: blablaStore,
    demo: "https://blablastoreca.com",
    repo: null,
    private: true,
  },
  {
    id: "click-tech",
    title: "Click Tech",
    category: "fullstack",
    year: 2026,
    summary:
      "Tienda mayorista de accesorios para celular con precio al mayor y al detal, pedidos por WhatsApp y un panel de administración completo.",
    highlights: [
      "Carga masiva de productos y descuentos desde Excel, con validación por fila",
      "Dashboard de ventas, visitas y productos más vendidos",
      "Modo demostración que funciona sin base de datos",
    ],
    file: "precios.ts",
    code: `export function precioUnitario(p: Producto, cantidad: number) {
  const mayor = cantidad >= config.minimoMayor;
  const base = mayor ? p.precioMayor : p.precioDetal;
  return aplicarDescuento(base, p.descuento);
}`,
    stack: ["TypeScript", "React", "Supabase", "PostgreSQL"],
    demo: null,
    repo: null,
    private: true,
  },
  {
    id: "terralicores",
    title: "Terralicores",
    category: "fullstack",
    year: 2026,
    summary:
      "Sistema interno de ventas e inventario para una licorería, pensado para varias cajas vendiendo al mismo tiempo.",
    highlights: [
      "Backend en Fastify con PostgreSQL y roles de administrador y cajero",
      "Pruebas de reglas de negocio y de concurrencia entre cajas",
      "Pruebas end-to-end con Playwright y pruebas de carga",
    ],
    file: "ventas.ts",
    code: `await db.transaction(async (tx) => {
  const stock = await tx.bloquearStock(item.id);
  if (stock < item.cantidad) throw new SinStock(item);
  await tx.registrarVenta(caja, item);
});`,
    stack: ["TypeScript", "React", "Vite", "Fastify", "PostgreSQL"],
    demo: null,
    repo: null,
    private: true,
  },
  {
    id: "aws-dr",
    title: "AWS Disaster Recovery",
    category: "cloud",
    year: 2026,
    summary:
      "Automatización del failover de una aplicación de us-east-1 a us-west-2, disparada desde un runbook de “botón rojo”.",
    highlights: [
      "Orquestación con Step Functions y Lambdas en Python",
      "Promoción de la réplica de RDS, escalado del ASG y registro en el ALB",
      "Cambio de DNS en Route 53 e infraestructura definida en Terraform",
    ],
    flow: ["Botón rojo (SSM)", "Validar réplica RDS", "Promover RDS", "Escalar ASG", "Registrar en ALB", "Route 53 → DR"],
    stack: ["AWS", "Terraform", "Python", "Step Functions", "Lambda"],
    demo: null,
    repo: "https://github.com/Ale8604/aws-dr-automation",
  },
  {
    id: "alsot",
    title: "Alsot Automatization",
    category: "cloud",
    year: 2026,
    summary:
      "Plataforma para automatizar acciones en redes sociales conectada a la API de Meta, con panel de publicaciones e historial.",
    highlights: [
      "Conexión de cuentas con OAuth y recepción de webhooks de Meta",
      "Tareas programadas (cron) que procesan las acciones pendientes",
      "Dashboard con detalle por publicación e historial",
    ],
    flow: ["OAuth con Meta", "Webhook", "Cola de acciones", "Cron", "Publicación"],
    stack: ["Next.js", "TypeScript", "Meta API"],
    demo: null,
    repo: "https://github.com/Ale8604/alsot-automatization",
  },
  {
    id: "terraform-aws",
    title: "Infraestructura AWS con Terraform",
    category: "cloud",
    year: 2026,
    summary:
      "Infraestructura como código para levantar una red y servidores en AWS de forma repetible.",
    highlights: [
      "VPC, instancias EC2 con user data y módulo propio para S3",
      "Estado remoto (backend) y variables separadas por entorno",
      "Validación con tflint",
    ],
    file: "main.tf",
    code: `module "s3" {
  source = "./modulos/s3"
}

resource "aws_instance" "web" {
  subnet_id = aws_subnet.publica.id
  user_data = file("scritps/userdata.sh")
}`,
    stack: ["Terraform", "AWS", "Bash"],
    demo: null,
    repo: "https://github.com/Ale8604/terraform_cloub",
  },
  {
    id: "cine-juntos",
    title: "Cine Juntos",
    category: "fullstack",
    year: 2026,
    summary:
      "Extensión de navegador para ver películas sincronizados a distancia en Netflix, Prime Video, Disney+, Max y YouTube.",
    highlights: [
      "Sincroniza play, pausa y saltos entre todos los de la sala",
      "Chat, reacciones y llamada de voz con WebRTC",
      "Servidor propio en Node.js con WebSockets",
    ],
    file: "content.js",
    code: `video.addEventListener("play", () =>
  ws.send({ type: "play", t: video.currentTime })
);

ws.on("play", ({ t }) => {
  video.currentTime = t;
  video.play();
});`,
    stack: ["JavaScript", "Chrome Extension", "WebSockets", "WebRTC", "Node.js"],
    demo: null,
    repo: null,
  },

  // ---------- Primeros proyectos (2022–2023) ----------
  {
    id: "ainoa-caps",
    title: "Ainoa Caps",
    category: "inicios",
    year: 2023,
    summary:
      "Mini e-commerce para un emprendimiento real de gorras, construido siguiendo la identidad visual del cliente.",
    stack: ["React", "JavaScript", "CSS"],
    image: ainoaCaps,
    demo: "https://ainoa-caps.vercel.app/",
    repo: "https://github.com/Ale8604/ainoa_caps",
  },
  {
    id: "cryptos",
    title: "Crypto Statistics",
    category: "inicios",
    year: 2023,
    summary:
      "Dashboard con las estadísticas de las 100 principales criptomonedas usando la API de CoinGecko. Proyecto en equipo.",
    stack: ["React", "Bootstrap", "API REST"],
    image: cryptos,
    demo: "https://dashboard-criptos-pink.vercel.app/",
    repo: "https://github.com/ElPardo16/DashboardCriptos",
  },
  {
    id: "wheel-of-doom",
    title: "Wheel of Doom",
    category: "inicios",
    year: 2022,
    summary:
      "Ruleta para sortear una lista de nombres de forma justa y aleatoria. Proyecto colaborativo.",
    stack: ["JavaScript", "Bootstrap", "HTML", "CSS"],
    image: wheelOfDoom,
    demo: "https://wheel-of-happy.netlify.app/",
    repo: "https://github.com/CatalinaVegaL/WheelOfDoom",
  },
  {
    id: "tetris",
    title: "Tetris",
    category: "inicios",
    year: 2022,
    summary:
      "El clásico Tetris en JavaScript puro, manipulando el DOM. Desarrollado en dupla.",
    stack: ["JavaScript", "HTML", "CSS"],
    image: tetris,
    demo: "https://tetris-woad.vercel.app/",
    repo: "https://github.com/Ale8604/tetris",
  },
  {
    id: "deezer",
    title: "Réplica de Deezer",
    category: "inicios",
    year: 2022,
    summary:
      "Maquetación de la interfaz de Deezer en equipo, practicando estructura y estilos en cascada.",
    stack: ["HTML", "CSS"],
    image: deezer,
    demo: "https://replica-deezer-g1.netlify.app/",
    repo: "https://github.com/ElPardo16/Replica-Deezer",
  },
  {
    id: "sabujcha",
    title: "SabujCha",
    category: "inicios",
    year: 2022,
    summary:
      "Landing page responsive de una marca de matcha. Uno de mis primeros proyectos de maquetación.",
    stack: ["HTML", "CSS"],
    image: sabujcha,
    demo: "https://matcha-six.vercel.app/",
    repo: "https://github.com/Ale8604/matcha",
  },
];

export const categories = [
  { id: "todos", label: "Todos" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "inicios", label: "Primeros proyectos" },
];
