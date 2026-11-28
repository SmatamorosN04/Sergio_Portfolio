import type { ProjectCaseStudy } from '../types/portfolio';

export const PROJECTS_DATA: ProjectCaseStudy[] = [
  {
    id: 'ai-voice-agents',
    title: {
      es: 'Plataforma de Agentes de Voz IA y Automatización B2B',
      en: 'B2B AI Voice Agents & Workflow Automation Platform',
    },
    subtitle: {
      es: 'Atención conversacional entrante/saliente conectada a CRM en tiempo real',
      en: 'Inbound/outbound conversational handling connected to real-time CRM workflows',
    },
    category: 'ai-automation',
    featured: true,
    year: '2026',
    clientOrContext: {
      es: 'Soluciones B2B & Ventas',
      en: 'B2B & Sales Operations',
    },
    problem: {
      es: 'Pérdida de prospectos por tiempos de respuesta lentos fuera de horario y calificación manual repetitiva.',
      en: 'Lead leakage caused by slow off-hours response times and repetitive manual qualification.',
    },
    architectureSummary: {
      es: 'Orquestación de eventos con n8n, motores de voz conversacional de baja latencia, webhooks seguros y PostgreSQL.',
      en: 'Event-driven orchestration with n8n, low-latency voice engines, secure webhooks, and PostgreSQL.',
    },
    solution: {
      es: 'Agentes autónomos capaces de calificar prospectos, agendar citas y sincronizar resúmenes estructurados en el CRM.',
      en: 'Autonomous agents capable of qualifying leads, booking appointments, and syncing structured summaries to the CRM.',
    },
    impactMetrics: [
      { label: { es: 'Cobertura operativa', en: 'Operational Coverage' }, value: '24/7' },
      { label: { es: 'Latencia de respuesta', en: 'Response Latency' }, value: '< 1.2s' },
    ],
    stack: ['n8n', 'Vapi.ai', 'FastAPI', 'Docker', 'PostgreSQL'],
  },
  {
    id: 'omnichannel-pos-kiosk',
    title: {
      es: 'Ecosistema E-Commerce y Kiosco POS con Pagos Integrados',
      en: 'Omnichannel E-Commerce & POS Kiosk with Integrated Payments',
    },
    subtitle: {
      es: 'Sincronización de pedidos digitales y cobro en punto de venta físico',
      en: 'Digital order synchronization and physical point-of-sale checkout',
    },
    category: 'fullstack',
    featured: true,
    year: '2026',
    clientOrContext: {
      es: 'Gastronomía & Retail',
      en: 'Hospitality & Retail',
    },
    problem: {
      es: 'Fricción en horas pico y desincronización entre órdenes web y terminales de cobro en tienda.',
      en: 'Peak-hour bottlenecks and desynchronization between web orders and in-store payment terminals.',
    },
    architectureSummary: {
      es: 'Frontend en Next.js + TypeScript, backend en Supabase e integración con Square Web Payments SDK.',
      en: 'Next.js + TypeScript frontend, Supabase backend, and Square Web Payments SDK integration.',
    },
    solution: {
      es: 'Flujo unificado de catálogo, inventario y cobro con tarjeta/terminal con trazabilidad en tiempo real.',
      en: 'Unified catalog, inventory, and card/terminal checkout flow with real-time order traceability.',
    },
    impactMetrics: [
      { label: { es: 'Sincronización', en: 'Order Sync' }, value: 'Tiempo real' },
      { label: { es: 'Reducción tiempo de cobro', en: 'Checkout Time Reduction' }, value: '-45%' },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Square SDK', 'Vercel'],
  },
  {
    id: 'citizen-security-ml',
    title: {
      es: 'Plataforma Móvil de Seguridad Ciudadana y Analítica Predictiva',
      en: 'Citizen Security Mobile App & Predictive Risk Analytics',
    },
    subtitle: {
      es: 'Reporte georreferenciado en tiempo real y mapas de calor con Machine Learning',
      en: 'Real-time georeferenced incident reporting and Machine Learning heatmaps',
    },
    category: 'systems-3d',
    featured: true,
    year: '2026',
    clientOrContext: {
      es: 'Seguridad & Analítica Geoespacial',
      en: 'Civic Tech & Geospatial Analytics',
    },
    problem: {
      es: 'Falta de visibilidad inmediata sobre incidencias urbanas y ausencia de análisis preventivo por zonas.',
      en: 'Lack of immediate visibility into urban incidents and absence of preventive zone-based risk analysis.',
    },
    architectureSummary: {
      es: 'App móvil en React Native (Expo) conectada a API REST en FastAPI con modelos predictivos y visualización cartográfica.',
      en: 'React Native (Expo) mobile app connected to a FastAPI REST backend with predictive models and map visualizations.',
    },
    solution: {
      es: 'Sistema de reporte ciudadano instantáneo y generación dinámica de zonas de riesgo para toma de decisiones.',
      en: 'Instant citizen reporting system and dynamic risk-zone generation for data-driven decision making.',
    },
    impactMetrics: [
      { label: { es: 'Procesamiento geoespacial', en: 'Geospatial Processing' }, value: 'Tiempo real' },
      { label: { es: 'Plataformas soportadas', en: 'Supported Platforms' }, value: 'iOS / Android' },
    ],
    stack: ['React Native', 'Expo', 'FastAPI', 'Python', 'Machine Learning'],
  },
];