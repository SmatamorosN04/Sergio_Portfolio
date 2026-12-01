import React from 'react';
import { SERVICES_DATA } from '../../data/services';
import { useLanguage } from '../../context/LanguageContext';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { lang, t, localize } = useLanguage();

  const xpPrimaryButtonStyle: React.CSSProperties = {
    width: '100%',
    fontFamily: 'Tahoma, Verdana, Arial, sans-serif',
    fontSize: '12px',
    fontWeight: 'bold',
    color: '#000000',
    padding: '6px 14px',
    background: 'linear-gradient(180deg, #ffffff 0%, #ecebe5 85%, #d8d0c4 100%)',
    border: '2px solid #003c74',
    borderRadius: '3px',
    boxShadow: 'inset 0 0 0 1px #69a1f8, 0 1px 1px rgba(0,0,0,0.15)',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  };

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
            💼{' '}
            {lang === 'es'
              ? 'Soluciones Tecnológicas & Consultoría B2B'
              : 'Technology Solutions & B2B Consulting'}
          </div>
          <div style={{ fontSize: '11px', color: '#dbeafe', marginTop: '2px' }}>
            {lang === 'es'
              ? 'Arquitectura de software e implementación de IA enfocadas en eficiencia operativa y retorno de inversión.'
              : 'Software architecture and AI implementation focused on operational efficiency and measurable ROI.'}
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
            http://sergiomatamoros.dpdns.org/servicios-b2b
          </span>
        </div>
      </header>

      {/* Panel principal */}
      <main
        style={{
          padding: '14px',
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '14px',
          alignItems: 'stretch',
        }}
      >
        {SERVICES_DATA.map((service, index) => {
          const title = localize(service.title);
          return (
            <section
              key={service.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backgroundColor: '#f7f6f0',
                borderTop: '2px solid #ffffff',
                borderLeft: '2px solid #ffffff',
                borderRight: '2px solid #aca899',
                borderBottom: '2px solid #aca899',
                outline: '1px solid #7f9db9',
              }}
            >
              <div>
                {/* Barra de título interna de cada Servicio */}
                <div
                  style={{
                    background:
                      'linear-gradient(90deg, #0054e3 0%, #2a83f3 65%, #7ab3f9 100%)',
                    color: '#ffffff',
                    padding: '6px 10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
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
                      0{index + 1}
                    </span>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '12.5px',
                        fontWeight: 'bold',
                        textShadow: '1px 1px 0px #002b7a',
                      }}
                    >
                      {title}
                    </h3>
                  </div>
                </div>

                {/* Franja amarilla estilo Tooltip XP con Tagline y Tiempo estimado */}
                <div
                  style={{
                    backgroundColor: '#ffffe1',
                    borderBottom: '1px solid #aca899',
                    padding: '6px 10px',
                    fontSize: '11px',
                    color: '#222222',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <div style={{ fontWeight: 'bold', color: '#003399' }}>
                    {localize(service.tagline)}
                  </div>
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        backgroundColor: '#ece9d8',
                        border: '1px solid #808080',
                        padding: '1px 6px',
                        fontSize: '10.5px',
                        fontWeight: 'bold',
                        color: '#15803d',
                      }}
                    >
                      ⏱ {lang === 'es' ? 'Entrega estimada: ' : 'Est. timeline: '}
                      {localize(service.estimatedTimeline)}
                    </span>
                  </div>
                </div>

                {/* Contenido descriptivo y Fieldset de Entregables */}
                <div style={{ padding: '10px 12px' }}>
                  <p
                    style={{
                      margin: '0 0 12px 0',
                      fontSize: '11.5px',
                      color: '#222222',
                      lineHeight: 1.45,
                    }}
                  >
                    {localize(service.description)}
                  </p>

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
                        padding: '0 5px',
                      }}
                    >
                      ✔ {lang === 'es' ? 'Entregables clave' : 'Key deliverables'}
                    </legend>
                    <ul
                      style={{
                        margin: 0,
                        paddingLeft: '16px',
                        fontSize: '11.5px',
                        color: '#111111',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '5px',
                        lineHeight: 1.35,
                      }}
                    >
                      {service.deliverables.map((item, idx) => (
                        <li key={idx}>{localize(item)}</li>
                      ))}
                    </ul>
                  </fieldset>
                </div>
              </div>

              {/* Pie de tarjeta con botón biselado XP */}
              <div
                style={{
                  padding: '8px 12px 12px 12px',
                  borderTop: '1px dashed #aca899',
                  marginTop: '4px',
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectService?.(title)}
                  style={xpPrimaryButtonStyle}
                >
                  📋 {t.common.requestQuote}
                </button>
              </div>
            </section>
          );
        })}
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
            ? `Listo — ${SERVICES_DATA.length} líneas de servicio disponibles`
            : `Done — ${SERVICES_DATA.length} service lines available`}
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

export default Services;