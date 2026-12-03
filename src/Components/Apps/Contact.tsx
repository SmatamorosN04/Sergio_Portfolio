import React, { useState } from 'react';
import { PROFILE_DATA } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

interface ContactProps {
  initialSubject?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialSubject = '' }) => {
  const { lang, t, localize } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: initialSubject || 'Desarrollo Web / SaaS',
    message: '',
  });

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes conectar fetch('TU_WEBHOOK_N8N', { method: 'POST', body: JSON.stringify(formData) })
    setSubmitted(true);
  };

  const xpInputStyle: React.CSSProperties = {
    width: '100%',
    padding: '4px 6px',
    fontFamily: 'Tahoma, Verdana, Arial, sans-serif',
    fontSize: '12px',
    color: '#000000',
    backgroundColor: '#ffffff',
    borderTop: '2px solid #808080',
    borderLeft: '2px solid #808080',
    borderRight: '1px solid #d4d0c8',
    borderBottom: '1px solid #d4d0c8',
    outline: 'none',
    boxSizing: 'border-box',
  };

  const xpButtonStyle: React.CSSProperties = {
    fontFamily: 'Tahoma, Verdana, Arial, sans-serif',
    fontSize: '11.5px',
    color: '#000000',
    padding: '4px 14px',
    background: 'linear-gradient(180deg, #ffffff 0%, #ecebe5 85%, #d8d0c4 100%)',
    border: '1px solid #003c74',
    borderRadius: '3px',
    boxShadow: 'inset 0 1px 0 #ffffff, 0 1px 1px rgba(0,0,0,0.12)',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '5px',
  };

  const xpPrimaryButtonStyle: React.CSSProperties = {
    ...xpButtonStyle,
    fontWeight: 'bold',
    border: '2px solid #003c74',
    boxShadow: 'inset 0 0 0 1px #69a1f8, 0 1px 1px rgba(0,0,0,0.15)',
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
      {/* Cabecera estilo Outlook Express / Centro de Mensajes XP */}
      <header
        style={{
          background:
            'linear-gradient(180deg, #0997ff 0%, #0053ee 45%, #0050ee 85%, #0665ff 100%)',
          color: '#ffffff',
          padding: '9px 14px',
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
              fontSize: '14px',
              fontWeight: 'bold',
              textShadow: '1px 1px 1px #002b7a',
            }}
          >
            ✉{' '}
            {lang === 'es'
              ? 'Centro de Contacto Ejecutivo & Cotizaciones'
              : 'Executive Contact & Inquiry Center'}
          </div>
          <div style={{ fontSize: '11px', color: '#dbeafe', marginTop: '1px' }}>
            {lang === 'es'
              ? 'Comunicación directa para proyectos B2B, consultoría e ingeniería'
              : 'Direct communication for B2B projects, consulting & engineering'}
          </div>
        </div>

        {/* Estado en línea estilo MSN Messenger */}
        <div
          style={{
            backgroundColor: '#ffffe1',
            color: '#000000',
            border: '1px solid #003399',
            padding: '3px 9px',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#16a34a',
              border: '1px solid #14532d',
              display: 'inline-block',
            }}
          />
          <span style={{ fontWeight: 'bold', color: '#15803d' }}>
            {localize(PROFILE_DATA.availabilityLabel)}
          </span>
        </div>
      </header>

      {/* Barra de herramientas estilo Outlook Express */}
      <div
        style={{
          background: 'linear-gradient(180deg, #f9f8f4 0%, #e4e1d5 100%)',
          borderBottom: '1px solid #919b9c',
          padding: '6px 12px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px' }}>
          <span style={{ fontWeight: 'bold', color: '#333333' }}>
            {lang === 'es' ? 'Para:' : 'To:'}
          </span>
          <span
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #7f9db9',
              padding: '2px 8px',
              fontFamily: '"Courier New", monospace',
              color: '#003399',
              fontWeight: 'bold',
            }}
          >
            {PROFILE_DATA.email}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button type="button" onClick={handleCopyEmail} style={xpButtonStyle}>
            📋 {copied ? t.common.copied : t.common.copyEmail}
          </button>

          <a
            href={PROFILE_DATA.socials.github}
            target="_blank"
            rel="noreferrer"
            style={xpButtonStyle}
          >
            🌐 GitHub
          </a>

          <a
            href={PROFILE_DATA.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            style={xpButtonStyle}
          >
            💼 LinkedIn
          </a>
        </div>
      </div>

      {/* Cuerpo principal */}
      <main style={{ padding: '14px', flex: 1 }}>
        {submitted ? (
          <div
            style={{
              backgroundColor: '#ffffff',
              borderTop: '2px solid #ffffff',
              borderLeft: '2px solid #ffffff',
              borderRight: '2px solid #aca899',
              borderBottom: '2px solid #aca899',
              outline: '1px solid #7f9db9',
              padding: '20px',
              textAlign: 'center',
              maxWidth: '460px',
              margin: '12px auto',
            }}
          >
            <div
              style={{
                backgroundColor: '#ffffe1',
                border: '1px solid #aca899',
                padding: '12px',
                marginBottom: '14px',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#003399', marginBottom: '4px' }}>
                ✔ {lang === 'es' ? 'Mensaje enviado correctamente' : 'Message sent successfully'}
              </div>
              <p style={{ margin: 0, fontSize: '11.5px', color: '#222222' }}>
                {lang === 'es'
                  ? 'Tu solicitud ha sido registrada. Responderé en menos de 24 horas hábiles.'
                  : 'Your inquiry has been logged. I will respond within 24 business hours.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              style={xpPrimaryButtonStyle}
            >
              {lang === 'es' ? 'Redactar nuevo mensaje' : 'Compose new message'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <fieldset
              style={{
                border: '1px solid #d0d0bf',
                borderRadius: '4px',
                padding: '12px 14px',
                margin: 0,
                backgroundColor: '#f7f6f0',
              }}
            >
              <legend
                style={{
                  color: '#0046d5',
                  fontWeight: 'bold',
                  fontSize: '11.5px',
                  padding: '0 6px',
                }}
              >
                {lang === 'es' ? 'Nuevo Mensaje / Solicitud Comercial' : 'New Message / Business Inquiry'}
              </legend>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '10px',
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '11.5px',
                        fontWeight: 'bold',
                        marginBottom: '3px',
                        color: '#222222',
                      }}
                    >
                      {lang === 'es' ? 'Nombre / Empresa:' : 'Name / Company:'}
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={
                        lang === 'es' ? 'Ej. Carlos Méndez - TechCorp' : 'e.g. John Doe - TechCorp'
                      }
                      style={xpInputStyle}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '11.5px',
                        fontWeight: 'bold',
                        marginBottom: '3px',
                        color: '#222222',
                      }}
                    >
                      {lang === 'es' ? 'Correo electrónico:' : 'Work email:'}
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="nombre@empresa.com"
                      style={xpInputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11.5px',
                      fontWeight: 'bold',
                      marginBottom: '3px',
                      color: '#222222',
                    }}
                  >
                    {lang === 'es' ? 'Asunto / Tipo de requerimiento:' : 'Subject / Inquiry type:'}
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    style={xpInputStyle}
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
                  <label
                    style={{
                      display: 'block',
                      fontSize: '11.5px',
                      fontWeight: 'bold',
                      marginBottom: '3px',
                      color: '#222222',
                    }}
                  >
                    {lang === 'es' ? 'Mensaje:' : 'Message:'}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      lang === 'es'
                        ? 'Describe brevemente objetivos, alcance o plazos estimados...'
                        : 'Briefly describe your goals, scope, or estimated timeline...'
                    }
                    style={{ ...xpInputStyle, resize: 'vertical', lineHeight: 1.4 }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '8px',
                    paddingTop: '6px',
                    borderTop: '1px solid #d0d0bf',
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        name: '',
                        email: '',
                        inquiryType: initialSubject || 'Desarrollo de Software Web & Móvil',
                        message: '',
                      })
                    }
                    style={xpButtonStyle}
                  >
                    {lang === 'es' ? 'Limpiar' : 'Clear'}
                  </button>
                  <button type="submit" style={xpPrimaryButtonStyle}>
                    📤 {lang === 'es' ? 'Enviar solicitud' : 'Send inquiry'}
                  </button>
                </div>
              </div>
            </fieldset>
          </form>
        )}
      </main>

      {/* Barra de estado inferior estilo Outlook Express */}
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
          {lang === 'es' ? 'Listo para enviar mensaje' : 'Ready to send message'}
        </div>
        <div
          style={{
            borderTop: '1px solid #808080',
            borderLeft: '1px solid #808080',
            borderRight: '1px solid #ffffff',
            borderBottom: '1px solid #ffffff',
            padding: '1px 10px',
            fontWeight: 'bold',
            color: '#15803d',
          }}
        >
          ● {lang === 'es' ? 'En línea' : 'Online'}
        </div>
      </footer>
    </div>
  );
};

export default Contact;