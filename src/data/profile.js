import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiVite, SiHtml5, SiCss,
  SiNodedotjs, SiExpress, SiFastify, SiPrisma, SiPostgresql, SiSupabase, SiSocketdotio,
  SiTerraform, SiPython, SiGnubash, SiLinux, SiVercel, SiGit,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export const profile = {
  name: "Alejandro Sotelo",
  role: "Full-Stack & Cloud/DevOps",
  github: "https://github.com/Ale8604",
  linkedin: "https://www.linkedin.com/in/alejandrosoteloramos/",
  instagram: "https://www.instagram.com/alejo_jsr/",
};

// Credenciales públicas de EmailJS (las mismas que ya usaba el formulario).
export const emailjsConfig = {
  serviceId: "service_w9qr3pi",
  templateId: "template_3ipf2xc",
  publicKey: "ovZgxR419g7SZpNuJ",
};

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Vite", icon: SiVite, color: "#9A6BFF" },
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#8F5FD8" },
    ],
  },
  {
    title: "Backend y datos",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#FFFFFF" },
      { name: "Fastify", icon: SiFastify, color: "#FFFFFF" },
      { name: "Prisma", icon: SiPrisma, color: "#FFFFFF" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#5B8DEF" },
      { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
      { name: "WebSockets", icon: SiSocketdotio, color: "#FFFFFF" },
    ],
  },
  {
    title: "Cloud y DevOps",
    items: [
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Terraform", icon: SiTerraform, color: "#8F5FE0" },
      { name: "Python", icon: SiPython, color: "#4B8BBE" },
      { name: "Bash", icon: SiGnubash, color: "#4EAA25" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Git", icon: SiGit, color: "#F05032" },
    ],
  },
];

