import React from 'react';
import { PROFILE_DATA } from '../data/profile';
import { PROJECTS_DATA } from '../data/project'; 
import { SERVICES_DATA } from '../data/services';
import { useLanguage } from '../context/LanguageContext';

interface ExecutiveViewProps {
  onSwitchToDesktop: () => void;
}

export const ExecutiveView: React.FC<ExecutiveViewProps> = ({ onSwitchToDesktop }) => {
  const { lang, toggleLang, t, localize } = useLanguage();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-y-auto">
      {/* Barra superior fija */}
      <nav className="sticky top-0 z-30 bg-slate-950/85 backdrop-blur-md border-b border-slate-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-bold text-sky-400 tracking-tight">{PROFILE_DATA.brandName}</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            {t.os.availableBadge}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="px-3 py-1.5 rounded-md text-xs font-semibold bg-slate-900 border border-slate-700 hover:border-sky-400 transition"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            onClick={onSwitchToDesktop}
            className="px-3.5 py-1.5 rounded-md text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 transition"
          >
            {t.os.desktopMode}
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12 space-y-16">
        {/* Hero Ejecutivo */}
        <section className="space-y-4">
          <p className="text-sm font-semibold text-sky-400 uppercase tracking-wider">
            {PROFILE_DATA.location}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            {PROFILE_DATA.fullName}
          </h1>
          <h2 className="text-xl text-slate-300 font-medium">
            {localize(PROFILE_DATA.headline)}
          </h2>
          <p className="text-slate-400 max-w-3xl leading-relaxed">
            {localize(PROFILE_DATA.executiveSummary)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {PROFILE_DATA.keyStats.map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/70 border border-slate-800"
              >
                <div className="text-xl font-bold text-sky-400">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-1">{localize(stat.label)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Casos de Estudio */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold border-b border-slate-800 pb-2">
            {t.os.apps.projects}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS_DATA.map((project) => (
              <article
                key={project.id}
                className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <span className="text-xs text-sky-400 font-semibold uppercase">
                    {localize(project.clientOrContext)} • {project.year}
                  </span>
                  <h4 className="text-lg font-bold text-white">{localize(project.title)}</h4>
                  <p className="text-sm text-slate-400">{localize(project.solution)}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Servicios B2B */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold border-b border-slate-800 pb-2">
            {t.os.apps.services}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES_DATA.map((service) => (
              <div
                key={service.id}
                className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3"
              >
                <h4 className="text-lg font-bold text-white">{localize(service.title)}</h4>
                <p className="text-sm text-slate-400">{localize(service.description)}</p>
                <ul className="text-sm text-slate-300 list-disc pl-5 space-y-1">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx}>{localize(item)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contacto Directo */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">{localize(PROFILE_DATA.availabilityLabel)}</h3>
            <p className="text-sm text-slate-400">{PROFILE_DATA.email}</p>
          </div>
          <div className="flex gap-3">
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold text-sm hover:bg-sky-400 transition"
            >
              {t.common.requestQuote}
            </a>
            <a
              href={PROFILE_DATA.socials.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-slate-800 text-white text-sm hover:bg-slate-700 transition"
            >
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ExecutiveView;