import React from 'react';
import { Send, ArrowRight, ShieldCheck, Zap, CheckCircle2, Clock } from 'lucide-react';

export default function Hero({ onOpenTrialModal }) {
  return (
    <section style={{
      padding: '90px 0 70px 0',
      position: 'relative',
      overflow: 'hidden'
    }} className="bg-grid-pattern">
      <div className="radial-glow-mint"></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Top Centered Content */}
        <div style={{ maxWidth: '820px', margin: '0 auto 56px auto', textAlign: 'center' }}>
          
          {/* Badge */}
          <div className="status-pill" style={{ marginBottom: '24px' }}>
            <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: '#34D399' }}></span>
            <span>Para Freelancers, Desenvolvedores & Agências</span>
          </div>

          {/* Value Proposition Headline */}
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            lineHeight: 1.15,
            letterSpacing: '-1.2px',
            marginBottom: '24px',
            color: '#FFFFFF'
          }}>
            Receba primeiro <span className="gradient-text">apenas os projetos</span> que realmente interessam para você.
          </h1>

          {/* Subheadline */}
          <p style={{
            fontSize: '1.2rem',
            color: '#94A3B8',
            lineHeight: 1.6,
            maxWidth: '680px',
            margin: '0 auto 36px auto',
            fontWeight: '400'
          }}>
            Chegue antes da concorrência no <strong>Workana, 99Freelas e Upwork</strong>. Nosso robô filtra milhares de publicações diárias e entrega no seu Telegram em segundos apenas oportunidades qualificadas pro seu perfil.
          </p>

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '40px'
          }}>
            <button 
              className="btn-primary"
              onClick={onOpenTrialModal}
              style={{ padding: '16px 32px', fontSize: '1rem', borderRadius: '10px' }}
            >
              <Send size={18} />
              <span>Receber Oportunidades no Telegram</span>
            </button>

            <a 
              href="#exemplo-alerta"
              className="btn-secondary"
              style={{ padding: '16px 26px', fontSize: '1rem', borderRadius: '10px', textDecoration: 'none' }}
            >
              <span>Ver Alerta de Exemplo</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            flexWrap: 'wrap',
            fontSize: '0.88rem',
            color: '#94A3B8'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} color="#34D399" />
              <span>Teste grátis sem cartão de crédito</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} color="#F59E0B" />
              <span>Alertas em &lt; 10 segundos</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} color="#34D399" />
              <span>Filtro anti-spam ativado</span>
            </div>
          </div>

        </div>

        {/* Hero Visual Mockup: Realistic Telegram Card */}
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <div className="telegram-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#0088CC', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                  <Send size={16} color="#FFF" style={{ margin: 'auto' }} />
                </div>
                <div>
                  <span style={{ fontWeight: '700', fontSize: '0.9rem', color: '#FFF' }}>Bot Radar de Oportunidades</span>
                  <span style={{ fontSize: '0.75rem', color: '#64748B', display: 'block' }}>bot oficial • agora mesmo</span>
                </div>
              </div>
              <span style={{ fontSize: '0.75rem', background: 'rgba(16,185,129,0.15)', color: '#34D399', padding: '3px 8px', borderRadius: '6px', fontWeight: '700' }}>
                98% Match Perfeito
              </span>
            </div>

            <div className="telegram-bubble">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94A3B8', marginBottom: '8px' }}>
                <span style={{ color: '#F59E0B', fontWeight: '700' }}>🏛️ WORKANA PRO</span>
                <span>⏱️ Há 12 segundos</span>
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FFF', marginBottom: '8px' }}>
                🚀 Criação de Landing Page SaaS & Integração Stripe / React
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#CBD5E1', lineHeight: '1.5', marginBottom: '14px' }}>
                Procuramos desenvolvedor com experiência em React e Tailwind para criar página de vendas com conversão imediata. Projeto urgente com início imediato.
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px dashed rgba(255,255,255,0.1)', fontSize: '0.88rem' }}>
                <span style={{ color: '#94A3B8' }}>Orçamento Estimado:</span>
                <span style={{ color: '#34D399', fontWeight: '800', fontFamily: 'var(--font-mono)' }}>R$ 3.500,00 – R$ 5.000,00</span>
              </div>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              <button 
                onClick={onOpenTrialModal}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: '8px',
                  background: '#0088CC',
                  border: 'none',
                  color: '#FFF',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <span>Ver Projeto no Workana</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
