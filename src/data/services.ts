import type { BusinessService } from '../types/portfolio';

export const SERVICES_DATA: BusinessService[] = [
  {
    id: 'custom-software',
    title: {
      es: 'Desarrollo de Software Web & Móvil a Medida',
      en: 'Custom Web & Mobile Software Development',
    },
    tagline: {
      es: 'Plataformas SaaS, paneles administrativos, POS y aplicaciones empresariales',
      en: 'SaaS platforms, admin dashboards, POS systems, and enterprise apps',
    },
    description: {
      es: 'Diseño y construcción de aplicaciones escalables desde la arquitectura de base de datos hasta la interfaz de usuario, listas para producción.',
      en: 'End-to-end design and engineering of scalable applications from database architecture to user interface, built for production.',
    },
    deliverables: [
      { es: 'Arquitectura técnica y modelo de datos', en: 'Technical architecture & data modeling' },
      { es: 'Aplicación web/móvil responsive y segura', en: 'Responsive, secure web/mobile application' },
      { es: 'Despliegue en nube y documentación', en: 'Cloud deployment & technical documentation' },
    ],
    estimatedTimeline: { es: '3 – 8 semanas', en: '3 – 8 weeks' },
  },
  {
    id: 'ai-agents-automation',
    title: {
      es: 'Agentes de IA y Automatización de Procesos (n8n)',
      en: 'AI Agents & Workflow Automation (n8n)',
    },
    tagline: {
      es: 'Atención comercial 24/7, agentes de voz y conexión inteligente entre sistemas',
      en: '24/7 sales handling, voice AI agents, and intelligent system integrations',
    },
    description: {
      es: 'Automatizo flujos operativos repetitivos e integro modelos de lenguaje y asistentes de voz directamente con tus herramientas actuales.',
      en: 'I automate repetitive operational workflows and integrate LLMs and voice assistants directly into your existing business stack.',
    },
    deliverables: [
      { es: 'Agentes de voz o chat entrenados con tu negocio', en: 'Custom-trained voice or chat AI agents' },
      { es: 'Flujos automatizados en n8n / APIs', en: 'Automated workflows in n8n / APIs' },
      { es: 'Integración con CRM, WhatsApp y calendarios', en: 'CRM, WhatsApp & calendar integrations' },
    ],
    estimatedTimeline: { es: '1 – 3 semanas', en: '1 – 3 weeks' },
  },
];