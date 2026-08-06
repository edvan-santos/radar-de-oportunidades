import React from 'react';
import { Send, ArrowRight, Zap, CheckCircle2, Clock, Star, Flame, Trophy, TrendingUp } from 'lucide-react';

export default function Hero({ onOpenTrialModal }) {
  return (
    <section style={{
      padding: '80px 0 60px 0',
      position: 'relative',
      overflow: 'hidden'
    }} className="bg-grid-pattern">
      <div className="radial-glow-mint"></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Top Centered Content */}
        <div style={{ maxWidth: '880px', margin: '0 auto 48px auto', textAlign: 'center' }}>
          
          {/* Badge */}
          <div className="status-pill" style={{ marginBottom: '20px' }}>
            <span className="dot-active"></span>
            <span>⚡ A Vantagem Competitiva dos Freelancers que Mais Faturam</span>
          </div>

          {/* Value Proposition Headline */}
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            lineHeight: 1.14,
            letterSpacing: '-1.5px',
            marginBottom: '20px',
            color: '#FFFFFF'
          }}>
            Seja um dos primeiros a enviar proposta e <span className="gradient-text">aumente suas chances</span> de fechar novos contratos.
          </h1>

          {/* Subheadline */}
          <p style={{
            fontSize: '1.2rem',
            color: '#94A3B8',
            lineHeight: 1.6,
            maxWidth: '760px',
            margin: '0 auto 32px auto',
            fontWeight: '400'
          }}>
            Nosso robô monitora milhares de oportunidades por dia e envia apenas aquelas compatíveis com seu perfil, em segundos, diretamente no Telegram.
          </p>

          {/* Action Buttons with High-Converting CTAs */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '36px'
          }}>
            <button 
              className="btn-primary"
              onClick={onOpenTrialModal}
              style={{ padding: '16px 36px', fontSize: '1.05rem', borderRadius: '10px' }}
            >
              <Zap size={18} />
              <span>Ativar Meu Radar Agora</span>
            </button>

            <button 
              className="btn-secondary"
              onClick={onOpenTrialModal}
              style={{ padding: '16px 28px', fontSize: '1.05rem', borderRadius: '10px' }}
            >
              <span>Começar Gratuitamente</span>
            </button>
          </div>

          {/* Live Proof Bar requested by User */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            padding: '16px 24px',
            borderRadius: '12px',
            background: 'rgba(18, 21, 28, 0.7)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            maxWidth: '820px',
            margin: '0 auto',
            fontSize: '0.88rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFF', fontWeight: '700' }}>
              <Flame size={16} color="#F59E0B" />
              <span>126 projetos hoje</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFF', fontWeight: '700' }}>
              <Trophy size={16} color="#34D399" />
              <span>42 clientes Ouro</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFF', fontWeight: '700' }}>
              <TrendingUp size={16} color="#34D399" />
              <span>18 projetos &gt; R$ 500</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#34D399', fontWeight: '700' }}>
              <Clock size={16} color="#34D399" />
              <span>7 publicados há menos de 5 min</span>
            </div>
          </div>

        </div>

        {/* Telegram Mockup */}
        <div style={{ maxWidth: '660px', margin: '0 auto' }}>
          <div className="telegram-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#0088CC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Send size={16} color="#FFF" />
                </div>
                <div>
                  <span style={{ fontWeight: '700', fontSize: '0.9rem', color: '#FFF' }}>Bot Radar de Oportunidades</span>
                  <span style={{ fontSize: '0.75rem', color: '#64748B', display: 'block' }}>alerta instantâneo • agora mesmo</span>
                </div>
              </div>
              <span style={{ fontSize: '0.75rem', background: 'rgba(16,185,129,0.15)', color: '#34D399', padding: '3px 8px', borderRadius: '6px', fontWeight: '700' }}>
                🔥 Chance de contratação: ALTA
              </span>
            </div>

            {/* Enriched Telegram Card content */}
            <div className="telegram-bubble">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94A3B8', marginBottom: '8px' }}>
                <span style={{ color: '#F59E0B', fontWeight: '700' }}>🏛️ WORKANA PRO</span>
                <span style={{ color: '#34D399', fontWeight: '700' }}>🎯 96% Match Perfeito</span>
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FFF', marginBottom: '8px' }}>
                🚀 Criação de Landing Page SaaS & Integração React / Stripe
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#CBD5E1', lineHeight: '1.5', marginBottom: '12px' }}>
                Procuramos desenvolvedor sênior em React para criar página de vendas com alta taxa de conversão.
              </p>

              {/* Enhanced Intelligence Row */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '8px',
                padding: '10px',
                background: 'rgba(10, 12, 16, 0.6)',
                borderRadius: '8px',
                marginBottom: '12px',
                fontSize: '0.78rem'
              }}>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Cliente Ouro</span>
                  <strong style={{ color: '#F59E0B' }}>★★★★☆ (89% cont.)</strong>
                </div>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Concorrência</span>
                  <strong style={{ color: '#34D399' }}>Apenas 3 propostas</strong>
                </div>
                <div>
                  <span style={{ color: '#64748B', display: 'block' }}>Chance</span>
                  <strong style={{ color: '#34D399' }}>Alta 🔥 (Seja o 4º)</strong>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '8px', borderTop: '1px dashed rgba(255,255,255,0.1)', fontSize: '0.85rem' }}>
                <span style={{ color: '#94A3B8' }}>Orçamento Estimado:</span>
                <span style={{ color: '#34D399', fontWeight: '800', fontFamily: 'var(--font-mono)' }}>R$ 4.500,00 – R$ 7.000,00</span>
              </div>
            </div>

            <div style={{ marginTop: '14px' }}>
              <button 
                onClick={onOpenTrialModal}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  background: '#0088CC',
                  border: 'none',
                  color: '#FFF',
                  fontWeight: '700',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <span>Quero Receber Projetos Agora</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
