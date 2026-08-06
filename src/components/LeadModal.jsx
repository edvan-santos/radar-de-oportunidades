import React, { useState } from 'react';
import { X, CheckCircle2, Radar, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LeadModal({ isOpen, onClose, preselectedItem }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    sector: 'ti'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Trigger celebration confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="glass-card" 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '520px',
          padding: '36px',
          background: '#0F172A',
          border: '1px solid rgba(0, 242, 254, 0.4)',
          position: 'relative',
          boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            color: '#94A3B8',
            cursor: 'pointer',
            padding: '4px'
          }}
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(0,242,254,0.15)',
                border: '1px solid rgba(0,242,254,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Radar size={20} color="#00F2FE" />
              </div>
              <span style={{ fontSize: '0.85rem', color: '#00F2FE', fontWeight: '700', uppercase: 'true' }}>
                Ativação Instantânea • 7 Dias Grátis
              </span>
            </div>

            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#FFF', marginBottom: '8px' }}>
              Comece a Rastrear Oportunidades
            </h3>

            {preselectedItem ? (
              <div style={{
                padding: '12px',
                background: 'rgba(0, 242, 254, 0.08)',
                borderRadius: '8px',
                border: '1px dashed rgba(0, 242, 254, 0.3)',
                marginBottom: '20px',
                fontSize: '0.85rem',
                color: '#CBD5E1'
              }}>
                📌 Solicitando acesso para: <strong style={{ color: '#FFF' }}>{preselectedItem.title}</strong> ({preselectedItem.value})
              </div>
            ) : (
              <p style={{ color: '#94A3B8', fontSize: '0.92rem', marginBottom: '24px' }}>
                Preencha os dados da sua empresa para liberar o painel de radar e receber alertas em tempo real no seu WhatsApp.
              </p>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                  Nome da Empresa / Razão Social *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Tech Solutions Ltda"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    background: 'rgba(7, 9, 14, 0.8)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#FFF',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                  Seu Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Carlos Eduardo"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    background: 'rgba(7, 9, 14, 0.8)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#FFF',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                    E-mail Corporativo *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="carlos@empresa.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      background: 'rgba(7, 9, 14, 0.8)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: '#FFF',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                    WhatsApp com DDD *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-9999"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      background: 'rgba(7, 9, 14, 0.8)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: '#FFF',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                  Segmento Principal *
                </label>
                <select
                  value={formData.sector}
                  onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    background: 'rgba(7, 9, 14, 0.8)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#FFF',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                >
                  <option value="ti">💻 Tecnologia, Software & Cloud</option>
                  <option value="engenharia">🏗️ Engenharia, Obras & Manutenção</option>
                  <option value="saude">🏥 Saúde, Hospitalar & Medicamentos</option>
                  <option value="consultoria">📊 Consultoria & Serviços B2B</option>
                  <option value="logistica">🚚 Logística & Transportes</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '10px', marginTop: '8px' }}
              >
                <span>Ativar Teste Grátis no WhatsApp</span>
                <ArrowRight size={18} />
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <ShieldCheck size={14} color="#10B981" />
                <span>Sem necessidade de cartão. Seus dados estão seguros.</span>
              </div>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '2px solid #10B981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px auto'
            }}>
              <CheckCircle2 size={36} color="#10B981" />
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#FFF', marginBottom: '12px' }}>
              Teste Grátis Ativado com Sucesso! 🎉
            </h3>

            <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: '1.6', marginBottom: '24px' }}>
              Enviamos a mensagem de confirmação e as credenciais de teste para o WhatsApp <strong style={{ color: '#00F2FE' }}>{formData.phone}</strong>.
            </p>

            <div style={{
              padding: '16px',
              background: 'rgba(7, 9, 14, 0.8)',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.08)',
              marginBottom: '24px',
              fontSize: '0.88rem',
              color: '#94A3B8',
              textAlign: 'left'
            }}>
              ✨ <strong>Próximos Passos:</strong><br />
              1. Acesse a mensagem no WhatsApp.<br />
              2. Responda com seus CNAEs ou palavras-chave.<br />
              3. O Radar enviará os primeiros relatórios em até 5 minutos!
            </div>

            <button
              className="btn-primary"
              onClick={handleReset}
              style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
            >
              Voltar ao Site
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
