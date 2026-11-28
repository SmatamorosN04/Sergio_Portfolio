import React, { useState } from 'react';
import { PROJECTS_DATA } from '../../data/project';
import { useLanguage } from '../../context/LanguageContext';
import type { LocalizedText, ProjectCategory } from '../../types/portfolio';

type FilterOption = 'all' | ProjectCategory;

export const CaseStudies: React.FC = () => {
  const { t, localize } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filters: { key: FilterOption; label: string }[] = [
    { key: 'all', label: t.projects.filterAll },
    { key: 'fullstack', label: t.projects.filterFullstack },
    { key: 'ai-automation', label: t.projects.filterAi },
    { key: 'systems-3d', label: t.projects.filterSystems },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project: { category: string; }) => project.category === activeFilter);

  return (
    <div style={{ padding: '20px', color: '#f8fafc', fontFamily: 'inherit' }}>
      {/* Barra de filtros */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '20px',
          paddingBottom: '12px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: isActive
                  ? '1px solid #38bdf8'
                  : '1px solid rgba(255,255,255,0.14)',
                background: isActive ? 'rgba(56, 189, 248, 0.16)' : 'rgba(15, 23, 42, 0.6)',
                color: isActive ? '#38bdf8' : '#cbd5e1',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Lista de casos de estudio */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        {filteredProjects.map((project: { id: React.Key | null | undefined; clientOrContext: LocalizedText; year: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; title: LocalizedText; subtitle: LocalizedText; problem: LocalizedText; architectureSummary: LocalizedText; solution: LocalizedText; stack: any[]; impactMetrics: any[]; }) => (
          <article
            key={project.id}
            style={{
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '10px',
              padding: '18px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
                marginBottom: '8px',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#38bdf8',
                    fontWeight: 600,
                  }}
                >
                  {localize(project.clientOrContext)} • {project.year}
                </span>
                <h3 style={{ margin: '4px 0', fontSize: '1.1rem', color: '#f8fafc' }}>
                  {localize(project.title)}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#94a3b8' }}>
                  {localize(project.subtitle)}
                </p>
              </div>
            </div>

            {/* Bloque Desafío -> Arquitectura -> Solución */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '12px',
                marginTop: '14px',
                padding: '12px',
                background: 'rgba(2, 6, 23, 0.55)',
                borderRadius: '8px',
                fontSize: '0.84rem',
              }}
            >
              <div>
                <strong style={{ color: '#f59e0b', display: 'block', marginBottom: '4px' }}>
                  {t.projects.problemLabel}
                </strong>
                <span style={{ color: '#cbd5e1', lineHeight: 1.45 }}>
                  {localize(project.problem)}
                </span>
              </div>
              <div>
                <strong style={{ color: '#38bdf8', display: 'block', marginBottom: '4px' }}>
                  {t.projects.architectureLabel}
                </strong>
                <span style={{ color: '#cbd5e1', lineHeight: 1.45 }}>
                  {localize(project.architectureSummary)}
                </span>
              </div>
              <div>
                <strong style={{ color: '#10b981', display: 'block', marginBottom: '4px' }}>
                  {t.projects.solutionLabel}
                </strong>
                <span style={{ color: '#cbd5e1', lineHeight: 1.45 }}>
                  {localize(project.solution)}
                </span>
              </div>
            </div>

            {/* Métricas de impacto y Stack */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                marginTop: '14px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {project.stack.map((tech: boolean | React.Key | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '0.75rem',
                      padding: '3px 9px',
                      borderRadius: '999px',
                      background: 'rgba(255,255,255,0.07)',
                      color: '#e2e8f0',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '14px' }}>
                {project.impactMetrics.map((metric: { value: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; label: LocalizedText; }, idx: React.Key | null | undefined) => (
                  <div key={idx} style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38bdf8' }}>
                      {metric.value}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                      {localize(metric.label)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default CaseStudies;