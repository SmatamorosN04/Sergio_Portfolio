import type { ProfileData } from '../types/portfolio';

export const PROFILE_DATA: ProfileData = {
  fullName: 'Sergio Armando Matamoros Núñez',
  brandName: 'Sergio Matamoros AI',
  headline: {
    es: 'Ingeniero de Software Full-Stack & Arquitecto de Soluciones de IA',
    en: 'Full-Stack Software Engineer & AI Solutions Architect',
  },
  executiveSummary: {
    es: 'Desarrollo plataformas web y móviles escalables, sistemas de automatización empresarial y agentes de inteligencia artificial orientados a optimizar operaciones y acelerar la conversión comercial.',
    en: 'I build scalable web and mobile platforms, enterprise automation systems, and AI agents designed to streamline operations and accelerate business conversion.',
  },
  availabilityLabel: {
    es: 'Disponible para proyectos B2B y consultoría',
    en: 'Available for B2B projects & consulting',
  },
  location: 'Nicaragua (Remoto Global)',
  email: 'contacto@sergiomatamoros.dev',
  socials: {
    github: 'https://github.com/smatamorosn04',
    linkedin: 'https://www.linkedin.com/in/smatamorosn04/',
  },
  keyStats: [
    {
      value: 'Full-Stack',
      label: { es: 'Arquitectura Web & Móvil', en: 'Web & Mobile Architecture' },
    },
    {
      value: 'IA & Agentes',
      label: { es: 'Automatización Empresarial', en: 'Enterprise Automation' },
    },
    {
      value: 'End-to-End',
      label: { es: 'Diseño, Despliegue y Escalabilidad', en: 'Design, Deployment & Scale' },
    },
  ],
  skills: [
    {
      category: { es: 'Frontend & Móvil', en: 'Frontend & Mobile' },
      items: ['React', 'Next.js', 'TypeScript', 'Vue.js', 'React Native (Expo)'],
    },
    {
      category: { es: 'Backend & Datos', en: 'Backend & Data' },
      items: ['FastAPI (Python)', 'PostgreSQL / Supabase', 'SQL Server', 'REST APIs & Webhooks'],
    },
    {
      category: { es: 'IA, Automatización & Cloud', en: 'AI, Automation & Cloud' },
      items: ['n8n', 'Vapi.ai (Agentes de Voz)', 'Gemini / Ollama LLMs', 'Docker & Linux'],
    },
  ],
};