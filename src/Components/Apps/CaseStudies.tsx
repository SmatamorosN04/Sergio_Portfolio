import React, { useState } from 'react';
import { PROJECTS_DATA } from '../../data/project';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectCaseStudy, ProjectCategory } from '../../types/portfolio';

type FilterOption = 'all' | ProjectCategory;

export const CaseStudies: React.FC = () => {
  const { lang, t, localize } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filters: { key: FilterOption; label: string }[] = [
    { key: 'all', label: t.projects.filterAll },
    { key: 'fullstack', label: t.projects.filterFullstack },
    { key: 'ai-automation', label: t.projects.filterAi },
    { key: 'systems-3d', label: t.projects.filterSystems },
  ];

  const projectsList = PROJECTS_DATA as ProjectCaseStudy[];

  const filteredProjects =
    activeFilter === 'all'
      ? projectsList
      : projectsList.filter((project) => project.category === activeFilter);

  return (
    <div
      style={{
        fontFamily: 'Tahoma, Verdana, "Segoe UI", Arial, sans-serif',
        fontSize: '12px',
        color: '#000000',
        backgroundColor: '#ece9d8',
        border: '1px solid #0054e3',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100%',
      }}
    >
      {/* Cabecera estilo Portal Web XP / MSN 2003 */}
      <header
        style={{
          background:
            'linear-gradient(180deg, #0997ff 0%, #0053ee 45%, #0050ee 85%, #0665ff 100%)',
          color: '#ffffff',
          padding: '10px 14px',
          borderBottom: '2px solid #003399',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '15px',
              fontWeight: 'bold',
              textShadow: '1px 1px 1px #002b7a',
              letterSpacing: '0.2px',
            }}
          >
            {lang === 'es'
              ? '📁 Centro de Casos de Estudio & Soluciones Empresariales'
              : '📁 Enterprise Case Studies & Solutions Center'}
          </div>
          <div style={{ fontSize: '11px', color: '#dbeafe', marginTop: '2px' }}>
            {lang === 'es'
              ? 'Arquitectura de Software • Sistemas en Producción • Resultados Verificados'
              : 'Software Architecture • Production Systems • Verified Outcomes'}
          </div>
        </div>

        {/* Barra de dirección simulada estilo IE6 */}
        <div
          style={{
            backgroundColor: '#ffffff',
            color: '#000000',
            borderTop: '1px solid #7f9db9',
            borderLeft: '1px solid #7f9db9',
            borderRight: '1px solid #ffffff',
            borderBottom: '1px solid #ffffff',
            padding: '3px 8px',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span style={{ color: '#666666', fontWeight: 'bold' }}>
            {lang === 'es' ? 'Dirección:' : 'Address:'}
          </span>
          <span style={{ fontFamily: '"Courier New", monospace', color: '#003399' }}>
            http://sergiomatamoros.dpdns.org/casos-estudio
          </span>
        </div>
      </header>

      {/* Pestañas clásicas de Windows XP Luna (con borde superior naranja en la activa) */}
      <nav
        style={{
          backgroundColor: '#ece9d8',
          padding: '10px 12px 0 12px',
          borderBottom: '1px solid #919b9c',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '3px',
        }}
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              style={{
                fontFamily: 'Tahoma, Verdana, Arial, sans-serif',
                fontSize: '11px',
                fontWeight: isActive ? 'bold' : 'normal',
                color: '#000000',
                padding: isActive ? '5px 14px 6px 14px' : '4px 12px',
                marginBottom: isActive ? '-1px' : '0',
                cursor: 'pointer',
                borderTopLeftRadius: '4px',
                borderTopRightRadius: '4px',
                borderLeft: '1px solid #919b9c',
                borderRight: '1px solid #919b9c',
                borderBottom: isActive ? '1px solid #ffffff' : '1px solid #919b9c',
                borderTop: isActive ? '3px solid #e68b2c' : '1px solid #919b9c',
                background: isActive
                  ? '#ffffff'
                  : 'linear-gradient(180deg, #ffffff 0%, #ecebe5 86%, #d8d0c4 100%)',
              }}
            >
              {filter.label}
            </button>
          );
        })}
      </nav>

      {/* Panel principal blanco estilo propiedad XP */}
      <main
        style={{
          backgroundColor: '#ffffff',
          margin: '0 12px 12px 12px',
          padding: '14px',
          borderLeft: '1px solid #919b9c',
          borderRight: '1px solid #919b9c',
          borderBottom: '1px solid #919b9c',
          boxShadow: '1px 1px 0px #ffffff',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        {filteredProjects.map((project, index) => (
          <article
            key={project.id}
            style={{
              backgroundColor: '#f7f6f0',
              borderTop: '2px solid #ffffff',
              borderLeft: '2px solid #ffffff',
              borderRight: '2px solid #aca899',
              borderBottom: '2px solid #aca899',
              outline: '1px solid #7f9db9',
            }}
          >
            {/* Barra de título interna de cada Caso de Estudio */}
            <div
              style={{
                background:
                  'linear-gradient(90deg, #0054e3 0%, #2a83f3 65%, #7ab3f9 100%)',
                color: '#ffffff',
                padding: '5px 10px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span
                  style={{
                    backgroundColor: '#ffcc00',
                    color: '#000000',
                    fontWeight: 'bold',
                    fontSize: '10px',
                    padding: '1px 5px',
                    border: '1px solid #806600',
                  }}
                >
                  #{index + 1}
                </span>
                <h3
                  style={{
                    margin: 0,
                    fontSize: '13px',
                    fontWeight: 'bold',
                    textShadow: '1px 1px 0px #002b7a',
                  }}
                >
                  {localize(project.title)}
                </h3>
              </div>

              <span
                style={{
                  fontSize: '11px',
                  backgroundColor: '#ece9d8',
                  color: '#003399',
                  fontWeight: 'bold',
                  padding: '2px 7px',
                  border: '1px solid #003399',
                }}
              >
                {localize(project.clientOrContext)} ({project.year})
              </span>
            </div>

            {/* Subtítulo / Resumen ejecutivo */}
            <div
              style={{
                backgroundColor: '#ffffe1',
                borderBottom: '1px solid #aca899',
                padding: '6px 10px',
                fontSize: '11px',
                color: '#333333',
              }}
            >
              <strong>{lang === 'es' ? 'Resumen:' : 'Summary:'}</strong>{' '}
              {localize(project.subtitle)}
            </div>

            {/* Cuerpo con Fieldsets clásicos de Windows XP */}
            <div style={{ padding: '10px' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: '10px',
                }}
              >
                <fieldset
                  style={{
                    border: '1px solid #d0d0bf',
                    borderRadius: '4px',
                    padding: '8px 10px',
                    margin: 0,
                    backgroundColor: '#ffffff',
                  }}
                >
                  <legend
                    style={{
                      color: '#b45309',
                      fontWeight: 'bold',
                      fontSize: '11px',
                      padding: '0 4px',
                    }}
                  >
                    ⚠ {t.projects.problemLabel}
                  </legend>
                  <p style={{ margin: 0, fontSize: '11.5px', lineHeight: 1.4, color: '#222222' }}>
                    {localize(project.problem)}
                  </p>
                </fieldset>

                <fieldset
                  style={{
                    border: '1px solid #d0d0bf',
                    borderRadius: '4px',
                    padding: '8px 10px',
                    margin: 0,
                    backgroundColor: '#ffffff',
                  }}
                >
                  <legend
                    style={{
                      color: '#0046d5',
                      fontWeight: 'bold',
                      fontSize: '11px',
                      padding: '0 4px',
                    }}
                  >
                    ⚙ {t.projects.architectureLabel}
                  </legend>
                  <p style={{ margin: 0, fontSize: '11.5px', lineHeight: 1.4, color: '#222222' }}>
                    {localize(project.architectureSummary)}
                  </p>
                </fieldset>

                <fieldset
                  style={{
                    border: '1px solid #d0d0bf',
                    borderRadius: '4px',
                    padding: '8px 10px',
                    margin: 0,
                    backgroundColor: '#ffffff',
                  }}
                >
                  <legend
                    style={{
                      color: '#15803d',
                      fontWeight: 'bold',
                      fontSize: '11px',
                      padding: '0 4px',
                    }}
                  >
                    ✔ {t.projects.solutionLabel}
                  </legend>
                  <p style={{ margin: 0, fontSize: '11.5px', lineHeight: 1.4, color: '#222222' }}>
                    {localize(project.solution)}
                  </p>
                </fieldset>
              </div>

              {/* Pie de tarjeta: Tecnologías y KPIs en cajas biseladas */}
              <div
                style={{
                  marginTop: '10px',
                  paddingTop: '8px',
                  borderTop: '1px dashed #aca899',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#444444', marginRight: '4px' }}>
                    Stack:
                  </span>
                  {project.stack.map((tech, idx) => (
                    <span
                      key={`${project.id}-tech-${idx}`}
                      style={{
                        fontSize: '11px',
                        padding: '2px 7px',
                        backgroundColor: '#ece9d8',
                        color: '#000000',
                        borderTop: '1px solid #ffffff',
                        borderLeft: '1px solid #ffffff',
                        borderRight: '1px solid #808080',
                        borderBottom: '1px solid #808080',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Indicadores KPI estilo monitor clásico */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {project.impactMetrics.map((metric, idx) => (
                    <div
                      key={`${project.id}-metric-${idx}`}
                      style={{
                        backgroundColor: '#000000',
                        color: '#00ff00',
                        fontFamily: '"Courier New", monospace',
                        padding: '4px 8px',
                        borderTop: '2px solid #808080',
                        borderLeft: '2px solid #808080',
                        borderRight: '2px solid #ffffff',
                        borderBottom: '2px solid #ffffff',
                        textAlign: 'right',
                      }}
                    >
                      <div style={{ fontSize: '12px', fontWeight: 'bold' }}>{metric.value}</div>
                      <div style={{ fontSize: '10px', color: '#a3e635' }}>
                        {localize(metric.label)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </main>

      {/* Barra de estado inferior estilo Internet Explorer 6 */}
      <footer
        style={{
          marginTop: 'auto',
          backgroundColor: '#ece9d8',
          borderTop: '1px solid #aca899',
          padding: '3px 10px',
          fontSize: '11px',
          color: '#333333',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            borderTop: '1px solid #808080',
            borderLeft: '1px solid #808080',
            borderRight: '1px solid #ffffff',
            borderBottom: '1px solid #ffffff',
            padding: '1px 8px',
            flex: 1,
            marginRight: '8px',
          }}
        >
          {lang === 'es'
            ? `Listo — Mostrando ${filteredProjects.length} caso(s) de estudio`
            : `Done — Showing ${filteredProjects.length} case stud(ies)`}
        </div>
        <div
          style={{
            borderTop: '1px solid #808080',
            borderLeft: '1px solid #808080',
            borderRight: '1px solid #ffffff',
            borderBottom: '1px solid #ffffff',
            padding: '1px 10px',
            fontWeight: 'bold',
            color: '#003399',
          }}
        >
          🌐 Internet
        </div>
      </footer>
    </div>
  );
};

export default CaseStudies;