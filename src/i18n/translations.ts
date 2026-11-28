import type { Language } from '../types/portfolio';

export const UI_TRANSLATIONS = {
  es: {
    os: {
      executiveMode: 'Vista Ejecutiva',
      desktopMode: 'Vista Escritorio',
      availableBadge: 'Disponible',
      apps: {
        about: 'Perfil Ejecutivo',
        projects: 'Casos de Estudio',
        services: 'Servicios B2B',
        terminal: 'Terminal CLI',
        contact: 'Contacto',
      },
    },
    projects: {
      filterAll: 'Todos',
      filterFullstack: 'Full-Stack',
      filterAi: 'IA & Automatización',
      filterSystems: 'Sistemas & 3D',
      problemLabel: 'Desafío',
      architectureLabel: 'Arquitectura',
      solutionLabel: 'Solución',
      viewCode: 'Código',
      viewLive: 'Demo',
    },
    common: {
      copyEmail: 'Copiar correo',
      copied: '¡Copiado!',
      requestQuote: 'Solicitar propuesta',
    },
  },
  en: {
    os: {
      executiveMode: 'Executive View',
      desktopMode: 'Desktop View',
      availableBadge: 'Available',
      apps: {
        about: 'Executive Profile',
        projects: 'Case Studies',
        services: 'B2B Services',
        terminal: 'CLI Terminal',
        contact: 'Contact',
      },
    },
    projects: {
      filterAll: 'All',
      filterFullstack: 'Full-Stack',
      filterAi: 'AI & Automation',
      filterSystems: 'Systems & 3D',
      problemLabel: 'Challenge',
      architectureLabel: 'Architecture',
      solutionLabel: 'Solution',
      viewCode: 'Code',
      viewLive: 'Live Demo',
    },
    common: {
      copyEmail: 'Copy email',
      copied: 'Copied!',
      requestQuote: 'Request proposal',
    },
  },
} as const;

export type TranslationDictionary = (typeof UI_TRANSLATIONS)[Language];