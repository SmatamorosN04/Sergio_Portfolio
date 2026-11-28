import React from 'react';
import { SERVICES_DATA } from '../../data/services';
import { useLanguage } from '../../context/LanguageContext';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { lang, t, localize } = useLanguage();

  return (
    <div style={{ padding: '20px', color: '#f8fafc' }}>
      <header style={{ marginBottom: '18px' }}>
        <h2 style={{ margin: '0 0 6px 0', fontSize: '1.25rem' }}>
          {lang === 'es'
            ? 'Soluciones Tecnológicas & Consultoría B2B'
            : 'Technology Solutions & B2B Consulting'}
        </h2>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#94a3b8' }}>
          {lang === 'es'
            ? 'Arquitectura de software e implementación de IA enfocadas en eficiencia operativa y retorno de inversión.'
            : 'Software architecture and AI implementation focused on operational efficiency and measurable ROI.'}
        </p>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '16px',
        }}
      >
        {SERVICES_DATA.map((service) => {
          const title = localize(service.title);
          return (
            <section
              key={service.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '10px',
                padding: '18px',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-block',
                    fontSize: '0.75rem',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    background: 'rgba(56, 189, 248, 0.14)',
                    color: '#38bdf8',
                    fontWeight: 600,
                    marginBottom: '10px',
                  }}
                >
                  {lang === 'es' ? 'Entrega estimada: ' : 'Est. timeline: '}
                  {localize(service.estimatedTimeline)}
                </div>

                <h3 style={{ margin: '0 0 6px 0', fontSize: '1.08rem' }}>{title}</h3>
                <p style={{ margin: '0 0 12px 0', fontSize: '0.84rem', color: '#38bdf8' }}>
                  {localize(service.tagline)}
                </p>
                <p
                  style={{
                    margin: '0 0 14px 0',
                    fontSize: '0.86rem',
                    color: '#cbd5e1',
                    lineHeight: 1.5,
                  }}
                >
                  {localize(service.description)}
                </p>

                <div style={{ marginBottom: '16px' }}>
                  <strong
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: '#94a3b8',
                      marginBottom: '8px',
                    }}
                  >
                    {lang === 'es' ? 'Entregables clave:' : 'Key deliverables:'}
                  </strong>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '18px',
                      fontSize: '0.85rem',
                      color: '#e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                    }}
                  >
                    {service.deliverables.map((item, idx) => (
                      <li key={idx}>{localize(item)}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={() => onSelectService?.(title)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#38bdf8',
                  color: '#0f172a',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                {t.common.requestQuote}
              </button>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default Services;