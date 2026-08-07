import React, { useState } from 'react';
import { X, CheckCircle2, Send, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function LeadModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    telegram: '',
    category: 'ti',
    keywords: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    confetti({
      particleCount: 90,
      spread: 60,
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
          maxWidth: '500px',
          padding: '36px',
          background: '#12151C',
          border: '1px solid rgba(52, 211, 153, 0.4)',
          position: 'relative',
          boxShadow: '0 25px 50px rgba(0,0,0,0.8)'
        }}
      >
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
          <X size={18} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                background: 'rgba(52, 211, 153, 0.15)',
                border: '1px solid rgba(52, 211, 153, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Send size={18} color="#34D399" />
              </div>
              <span style={{ fontSize: '0.82rem', color: '#34D399', fontWeight: '700' }}>
                Ativação em 1 Minuto • 7 Dias Grátis
              </span>
            </div>

            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#FFF', marginBottom: '8px' }}>
              Ativar Meu Radar no Telegram
            </h3>

            <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '24px' }}>
              Informe seus dados para conectar o bot oficial e receber alertas das suas categorias preferidas.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                  Seu Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Carlos Santos"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    background: 'rgba(10, 12, 16, 0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#FFF',
                    fontSize: '0.92rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                    E-mail *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="carlos@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      background: 'rgba(10, 12, 16, 0.8)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#FFF',
                      fontSize: '0.92rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                    @ Telegram *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="@seu_usuario"
                    value={formData.telegram}
                    onChange={(e) => setFormData({ ...formData, telegram: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      background: 'rgba(10, 12, 16, 0.8)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#FFF',
                      fontSize: '0.92rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                  Categoria de Projeto Principal *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    background: 'rgba(10, 12, 16, 0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#FFF',
                    fontSize: '0.92rem',
                    outline: 'none'
                  }}
                >
                  <option value="todas">✅ Todas as categorias</option>
                  <option value="ti">💻 TI e Programação</option>
                  <option value="design">🎨 Design e Multimedia</option>
                  <option value="traducao">✍️ Tradução e conteúdos</option>
                  <option value="marketing">📈 Marketing e Vendas</option>
                  <option value="suporte">📋 Suporte Administrativo</option>
                  <option value="juridico">⚖️ Jurídico</option>
                  <option value="financas">📊 Finanças e Administração</option>
                  <option value="engenharia">🏗️ Engenharia e Manufatura</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: '#CBD5E1', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>
                  Palavras-Chave de Interesse (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ex: React, Figma, Shopify, Contratos"
                  value={formData.keywords}
                  onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    background: 'rgba(10, 12, 16, 0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#FFF',
                    fontSize: '0.92rem',
                    outline: 'none'
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '8px', marginTop: '8px' }}
              >
                <Send size={16} />
                <span>Ativar Meu Teste Grátis no Telegram</span>
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.78rem', color: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <ShieldCheck size={14} color="#34D399" />
                <span>Sem necessidade de cartão. Cancelamento instantâneo.</span>
              </div>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(52, 211, 153, 0.15)',
              border: '2px solid #34D399',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto'
            }}>
              <CheckCircle2 size={32} color="#34D399" />
            </div>

            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#FFF', marginBottom: '10px' }}>
              Teste Grátis Ativado! 🚀
            </h3>

            <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px' }}>
              Enviamos a mensagem de ativação e o link de acesso do bot para o Telegram <strong style={{ color: '#34D399' }}>{formData.telegram}</strong>.
            </p>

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
