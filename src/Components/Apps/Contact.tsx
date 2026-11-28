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

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: '7px',
    border: '1px solid rgba(255,255,255,0.16)',
    background: 'rgba(2, 6, 23, 0.75)',
    color: '#f8fafc',
    fontSize: '0.88rem',
    boxSizing: 'border-box',
  };

  return (
    <div style={{ padding: '20px', color: '#f8fafc' }}>
      {/* Tarjeta de estado y canales directos */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          padding: '14px 16px',
          borderRadius: '10px',
          background: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid rgba(255,255,255,0.12)',
          marginBottom: '18px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span
              style={{
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                background: '#10b981',
                display: 'inline-block',
              }}
            />
            <span style={{ fontSize: '0.82rem', color: '#10b981', fontWeight: 600 }}>
              {localize(PROFILE_DATA.availabilityLabel)}
            </span>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>{PROFILE_DATA.email}</div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={handleCopyEmail}
            style={{
              padding: '7px 12px',
              borderRadius: '6px',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              background: 'rgba(56, 189, 248, 0.14)',
              color: '#38bdf8',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {copied ? t.common.copied : t.common.copyEmail}
          </button>

          <a
            href={PROFILE_DATA.socials.github}
            target="_blank"
            rel="noreferrer"
            style={{
              padding: '7px 12px',
              borderRadius: '6px',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.06)',
              color: '#f8fafc',
              fontSize: '0.82rem',
              textDecoration: 'none',
            }}
          >
            GitHub
          </a>

          <a
            href={PROFILE_DATA.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            style={{
              padding: '7px 12px',
              borderRadius: '6px',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.06)',
              color: '#f8fafc',
              fontSize: '0.82rem',
              textDecoration: 'none',
            }}
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Formulario de solicitud */}
      {submitted ? (
        <div
          style={{
            padding: '24px',
            borderRadius: '10px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            textAlign: 'center',
          }}
        >
          <h3 style={{ margin: '0 0 8px 0', color: '#34d399' }}>
            {lang === 'es' ? 'Mensaje recibido correctamente' : 'Message received successfully'}
          </h3>
          <p style={{ margin: '0 0 14px 0', fontSize: '0.88rem', color: '#cbd5e1' }}>
            {lang === 'es'
              ? 'Responderé a tu consulta en menos de 24 horas hábiles.'
              : 'I will get back to you within 24 business hours.'}
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            style={{
              padding: '7px 14px',
              borderRadius: '6px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'transparent',
              color: '#f8fafc',
              cursor: 'pointer',
            }}
          >
            {lang === 'es' ? 'Enviar otra consulta' : 'Send another inquiry'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>
                {lang === 'es' ? 'Nombre / Empresa' : 'Name / Company'}
              </label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={lang === 'es' ? 'Ej. Carlos Méndez - TechCorp' : 'e.g. John Doe - TechCorp'}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>
                {lang === 'es' ? 'Correo corporativo' : 'Work email'}
              </label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="nombre@empresa.com"
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>
              {lang === 'es' ? 'Tipo de requerimiento' : 'Inquiry type'}
            </label>
            <select
              value={formData.inquiryType}
              onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
              style={inputStyle}
            >
              <option value="Desarrollo de Software Web & Móvil">
                {lang === 'es' ? 'Desarrollo de Software Web & Móvil' : 'Custom Web & Mobile Development'}
              </option>
              <option value="Agentes de IA & Automatización">
                {lang === 'es' ? 'Agentes de IA & Automatización (n8n / Voz)' : 'AI Agents & Automation (n8n / Voice)'}
              </option>
              <option value="Posición Senior / Tech Lead">
                {lang === 'es' ? 'Oportunidad Laboral / Tech Lead' : 'Senior Role / Tech Lead Opportunity'}
              </option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>
              {lang === 'es' ? 'Detalles del proyecto o propuesta' : 'Project or proposal details'}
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
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: 'none',
              background: '#38bdf8',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
              marginTop: '4px',
            }}
          >
            {lang === 'es' ? 'Enviar solicitud' : 'Send inquiry'}
          </button>
        </form>
      )}
    </div>
  );
};

export default Contact;