import React, { useState } from 'react';
import { PROFILE_DATA } from '../data/profile';
import { PROJECTS_DATA } from '../data/project';
import { SERVICES_DATA } from '../data/services';
import { SITE_APPS } from '../Components/Apps/siteLinks';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectCaseStudy } from '../types/portfolio';

interface ExecutiveViewProps {
  onSwitchToDesktop: () => void;
}

export const ExecutiveView: React.FC<ExecutiveViewProps> = ({ onSwitchToDesktop }) => {
  const { lang, toggleLang, t, localize } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Desarrollo de Software Web & Móvil',
    message: '',
  });

  const projectsList = PROJECTS_DATA as ProjectCaseStudy[];

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setFormData((prev) => ({ ...prev, inquiryType: serviceTitle }));
    const contactEl = document.getElementById('exec-contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950 selection:bg-red-600 selection:text-white overflow-y-auto">
      {/* Navegación superior limpia con línea divisora */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a href="#exec-about" className="font-extrabold tracking-tight text-lg text-neutral-950">
              SERGIO<span className="text-red-600">.</span>MATAMOROS
            </a>
            <span className="hidden md:inline-flex items-center gap-2 text-xs font-medium text-red-700 border-l border-neutral-300 pl-4">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              {t.os.availableBadge}
            </span>
          </div>

          {/* Anclas de navegación rápida */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-neutral-600">
            <a href="#exec-about" className="hover:text-red-600 transition">
              {lang === 'es' ? 'Perfil' : 'About'}
            </a>
            <a href="#exec-deployments" className="hover:text-red-600 transition">
              {lang === 'es' ? 'Apps Live' : 'Live Apps'}
            </a>
            <a href="#exec-projects" className="hover:text-red-600 transition">
              {lang === 'es' ? 'Casos' : 'Case Studies'}
            </a>
            <a href="#exec-services" className="hover:text-red-600 transition">
              {lang === 'es' ? 'Servicios' : 'Services'}
            </a>
            <a href="#exec-stack" className="hover:text-red-600 transition">
              {lang === 'es' ? 'Tecnologías' : 'Stack'}
            </a>
            <a href="#exec-contact" className="hover:text-red-600 transition">
              {lang === 'es' ? 'Contacto' : 'Contact'}
            </a>
          </nav>

          {/* Controles de idioma y retorno al escritorio */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleLang}
              className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider border border-neutral-300 text-neutral-800 hover:border-red-600 hover:text-red-600 transition cursor-pointer"
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button
              type="button"
              onClick={onSwitchToDesktop}
              className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-red-600 text-white hover:bg-red-700 transition cursor-pointer"
            >
              {t.os.desktopMode}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* 1. ABOUT ME & GITHUB PROFILE */}
        <section id="exec-about" className="py-16 md:py-24 border-b border-neutral-200">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-red-600 mb-5">
            <span>{PROFILE_DATA.location}</span>
            <span>/</span>
            <a
              href={PROFILE_DATA.socials.github}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-red-800"
            >
              github.com/smatamorosn04 ↗
            </a>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-neutral-950 leading-[1.08] max-w-4xl">
            {PROFILE_DATA.fullName}
          </h1>

          <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-red-600 max-w-3xl">
            {localize(PROFILE_DATA.headline)}
          </h2>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <p className="lg:col-span-8 text-base sm:text-lg text-neutral-700 leading-relaxed">
              {localize(PROFILE_DATA.executiveSummary)}{' '}
              {lang === 'es'
                ? 'A través de mi actividad en GitHub desarrollo arquitecturas Full-Stack en producción, aplicaciones móviles, visualizaciones interactivas 3D y flujos autónomos de inteligencia artificial orientados a resultados medibles.'
                : 'Through my GitHub engineering work, I build production Full-Stack architectures, mobile apps, interactive 3D visualizations, and autonomous AI workflows focused on measurable outcomes.'}
            </p>

            <div className="lg:col-span-4 flex flex-col gap-3 border-l-2 border-red-600 pl-5">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                {lang === 'es' ? 'Enfoque de Ingeniería' : 'Engineering Focus'}
              </span>
              <ul className="text-sm text-neutral-800 space-y-1.5 font-medium">
                <li>— {lang === 'es' ? 'Sistemas Web, SaaS & POS' : 'Web Systems, SaaS & POS'}</li>
                <li>— {lang === 'es' ? 'Agentes de Voz IA & n8n' : 'AI Voice Agents & n8n'}</li>
                <li>— {lang === 'es' ? 'APIs REST & Bases de Datos' : 'REST APIs & Databases'}</li>
                <li>— {lang === 'es' ? 'Infraestructura Linux & Docker' : 'Linux & Docker Infrastructure'}</li>
              </ul>
            </div>
          </div>

          {/* Métricas clave en franja horizontal sin tarjetas */}
          <div className="mt-14 pt-8 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {PROFILE_DATA.keyStats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-red-600 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mt-1">
                  {localize(stat.label)}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 2. PROYECTOS DESPLEGADOS DEL ESCRITORIO (SITE_APPS) */}
        <section id="exec-deployments" className="py-16 border-b border-neutral-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                01 / {lang === 'es' ? 'Despliegues Activos' : 'Live Deployments'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                {lang === 'es'
                  ? 'Aplicaciones & Plataformas en Producción'
                  : 'Production Applications & Platforms'}
              </h3>
            </div>
            <p className="text-sm text-neutral-500 max-w-md">
              {lang === 'es'
                ? 'Accesos directos a las aplicaciones web disponibles dentro del entorno de escritorio.'
                : 'Direct links to the live web applications integrated into the desktop environment.'}
            </p>
          </div>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {SITE_APPS.map((site, idx) => (
              <div
                key={site.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-red-50/50 transition px-2"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs font-bold text-red-600">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="text-lg font-bold text-neutral-950">{site.title}</h4>
                    <span className="text-xs font-mono text-neutral-500 break-all">{site.url}</span>
                  </div>
                </div>

                <div className="flex items-center gap-5 text-xs font-bold uppercase tracking-wider pl-8 sm:pl-0">
                  {site.repoUrl && (
                    <a
                      href={site.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-neutral-600 hover:text-red-600 transition"
                    >
                      {lang === 'es' ? 'Repositorio' : 'Repository'} ↗
                    </a>
                  )}
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-red-600 hover:text-red-800 underline underline-offset-4 transition"
                  >
                    {lang === 'es' ? 'Abrir Proyecto' : 'Launch App'} ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. CASOS DE ESTUDIO & ARQUITECTURA */}
        <section id="exec-projects" className="py-16 border-b border-neutral-200">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              02 / {lang === 'es' ? 'Ingeniería Aplicada' : 'Applied Engineering'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
              {t.os.apps.projects}
            </h3>
          </div>

          <div className="divide-y divide-neutral-200 border-t border-neutral-200">
            {projectsList.map((project, idx) => (
              <article key={project.id} className="py-10 first:pt-8">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-bold text-red-600">
                      0{idx + 1}.
                    </span>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-neutral-950">
                      {localize(project.title)}
                    </h4>
                  </div>

                  <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                    {localize(project.clientOrContext)} — {project.year}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 mb-6 md:pl-8">
                  {localize(project.subtitle)}
                </p>

                {/* Desafío / Arquitectura / Solución en columnas abiertas sin tarjetas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:pl-8 mb-6">
                  <div className="border-t-2 border-neutral-900 pt-3">
                    <span className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      {t.projects.problemLabel}
                    </span>
                    <p className="text-sm text-neutral-800 leading-relaxed">
                      {localize(project.problem)}
                    </p>
                  </div>

                  <div className="border-t-2 border-red-600 pt-3">
                    <span className="block text-xs font-bold uppercase tracking-wider text-red-600 mb-1.5">
                      {t.projects.architectureLabel}
                    </span>
                    <p className="text-sm text-neutral-800 leading-relaxed">
                      {localize(project.architectureSummary)}
                    </p>
                  </div>

                  <div className="border-t-2 border-neutral-300 pt-3">
                    <span className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      {t.projects.solutionLabel}
                    </span>
                    <p className="text-sm text-neutral-800 leading-relaxed">
                      {localize(project.solution)}
                    </p>
                  </div>
                </div>

                {/* Stack y métricas en línea */}
                <div className="md:pl-8 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-neutral-600">
                    <span className="font-bold text-neutral-950 uppercase">Stack:</span>
                    {project.stack.map((tech, tIdx) => (
                      <span key={`${project.id}-tech-${tIdx}`}>
                        {tech}
                        {tIdx < project.stack.length - 1 ? ' /' : ''}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    {project.impactMetrics.map((metric, mIdx) => (
                      <div key={mIdx} className="flex items-baseline gap-2">
                        <span className="text-base font-black text-red-600">{metric.value}</span>
                        <span className="text-xs text-neutral-500">{localize(metric.label)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. SERVICIOS B2B */}
        <section id="exec-services" className="py-16 border-b border-neutral-200">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              03 / {lang === 'es' ? 'Consultoría & Desarrollo' : 'Consulting & Development'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
              {t.os.apps.services}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {SERVICES_DATA.map((service) => {
              const title = localize(service.title);
              return (
                <div
                  key={service.id}
                  className="border-t-2 border-red-600 pt-6 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold uppercase text-red-600">
                      {lang === 'es' ? 'Plazo estimado: ' : 'Est. timeline: '}
                      {localize(service.estimatedTimeline)}
                    </span>
                    <h4 className="text-xl font-extrabold text-neutral-950">{title}</h4>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {localize(service.description)}
                    </p>

                    <ul className="pt-2 space-y-2 text-sm text-neutral-800">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-red-600 font-bold">—</span>
                          <span>{localize(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => handleSelectServiceForQuote(title)}
                      className="text-xs font-bold uppercase tracking-wider text-red-600 hover:text-red-800 underline underline-offset-4 cursor-pointer"
                    >
                      {t.common.requestQuote} →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. APARTADO DE TECNOLOGÍAS */}
        <section id="exec-stack" className="py-16 border-b border-neutral-200">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-red-600">
              04 / {lang === 'es' ? 'Ecosistema Técnico' : 'Technical Ecosystem'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
              {lang === 'es' ? 'Tecnologías & Herramientas' : 'Technologies & Tooling'}
            </h3>
          </div>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {PROFILE_DATA.skills.map((group, idx) => (
              <div
                key={idx}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
              >
                <div className="md:col-span-4 text-sm font-bold uppercase tracking-wider text-red-600">
                  {localize(group.category)}
                </div>
                <div className="md:col-span-8 flex flex-wrap gap-x-6 gap-y-2 text-base font-medium text-neutral-900">
                  {group.items.map((skill) => (
                    <span key={skill} className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-red-600 inline-block" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. ÁREA DE CONTÁCTAME */}
        <section id="exec-contact" className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Columna izquierda: Canales directos */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                  05 / {lang === 'es' ? 'Contacto Directo' : 'Direct Contact'}
                </span>
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
                  {lang === 'es' ? 'Iniciemos un proyecto.' : "Let's build together."}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {lang === 'es'
                  ? 'Disponible para desarrollo de software a medida, integración de agentes de IA o posiciones de ingeniería.'
                  : 'Available for custom software engineering, AI agent integrations, or senior engineering roles.'}
              </p>

              <div className="space-y-3 pt-2 border-t border-neutral-200">
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {lang === 'es' ? 'Correo Electrónico' : 'Email Address'}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="text-lg font-bold text-neutral-950 hover:text-red-600 transition"
                  >
                    {PROFILE_DATA.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-xs font-bold uppercase tracking-wider text-red-600 underline underline-offset-4 cursor-pointer"
                  >
                    {copied ? t.common.copied : t.common.copyEmail}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2 text-xs font-bold uppercase tracking-wider">
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-900 hover:text-red-600 transition"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-900 hover:text-red-600 transition"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {/* Columna derecha: Formulario minimalista sin tarjeta */}
            <div className="lg:col-span-7 border-t-2 border-red-600 pt-6">
              {submitted ? (
                <div className="py-8 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-widest text-red-600">
                    {lang === 'es' ? 'Confirmación' : 'Confirmation'}
                  </div>
                  <h4 className="text-2xl font-bold text-neutral-950">
                    {lang === 'es'
                      ? 'Solicitud recibida correctamente.'
                      : 'Inquiry received successfully.'}
                  </h4>
                  <p className="text-sm text-neutral-600">
                    {lang === 'es'
                      ? 'Me pondré en contacto contigo en menos de 24 horas hábiles.'
                      : 'I will get back to you within 24 business hours.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider border border-neutral-950 text-neutral-950 hover:bg-red-600 hover:border-red-600 hover:text-white transition cursor-pointer"
                  >
                    {lang === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                        {lang === 'es' ? 'Nombre / Empresa' : 'Name / Company'}
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={
                          lang === 'es' ? 'Ej. Carlos Méndez - TechCorp' : 'e.g. John Doe - TechCorp'
                        }
                        className="w-full py-2.5 px-0 bg-transparent border-b border-neutral-300 focus:border-red-600 outline-none text-sm text-neutral-950 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                        {lang === 'es' ? 'Correo Corporativo' : 'Work Email'}
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nombre@empresa.com"
                        className="w-full py-2.5 px-0 bg-transparent border-b border-neutral-300 focus:border-red-600 outline-none text-sm text-neutral-950 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                      {lang === 'es' ? 'Tipo de Requerimiento' : 'Inquiry Type'}
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full py-2.5 px-0 bg-white border-b border-neutral-300 focus:border-red-600 outline-none text-sm text-neutral-950 transition"
                    >
                      <option value="Desarrollo de Software Web & Móvil">
                        {lang === 'es'
                          ? 'Desarrollo de Software Web & Móvil'
                          : 'Custom Web & Mobile Development'}
                      </option>
                      <option value="Agentes de IA & Automatización">
                        {lang === 'es'
                          ? 'Agentes de IA & Automatización (n8n / Voz)'
                          : 'AI Agents & Automation (n8n / Voice)'}
                      </option>
                      <option value="Posición Senior / Tech Lead">
                        {lang === 'es'
                          ? 'Oportunidad Laboral / Tech Lead'
                          : 'Senior Role / Tech Lead Opportunity'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                      {lang === 'es' ? 'Detalles del Proyecto' : 'Project Details'}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        lang === 'es'
                          ? 'Describe brevemente objetivos, alcance o plazos estimados...'
                          : 'Briefly describe your goals, scope, or estimated timeline...'
                      }
                      className="w-full py-2.5 px-0 bg-transparent border-b border-neutral-300 focus:border-red-600 outline-none text-sm text-neutral-950 resize-y transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-7 py-3 bg-red-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition cursor-pointer"
                  >
                    {lang === 'es' ? 'Enviar Solicitud' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página editorial */}
      <footer className="border-t border-neutral-200 py-8 px-6 text-xs text-neutral-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>
            © {new Date().getFullYear()} {PROFILE_DATA.fullName}.
          </span>
          <span className="font-mono text-red-600">sergiomatamoros.dpdns.org</span>
        </div>
      </footer>
    </div>
  );
};

export default ExecutiveView;