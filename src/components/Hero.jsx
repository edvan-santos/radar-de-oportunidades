import React from 'react';
import { Radar, ArrowRight, PlayCircle, Sparkles, CheckCircle2, Shield, Zap } from 'lucide-react';

export default function Hero({ onOpenTrialModal }) {
  return (
    <section style={{
      padding: '80px 0 60px 0',
      position: 'relative',
      overflow: 'hidden'
    }} className="bg-grid-pattern">
      <div className="radial-glow-cyan"></div>
      <div className="radial-glow-purple" style={{ top: '200px', right: '-150px' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
          
          {/* Badge */}
          <div className="badge-pulse" style={{ marginBottom: '24px' }}>
            <Sparkles size={16} color="#00F2FE" />
            <span>Radar de Oportunidades v2.4 • IA de Busca Comercial Ativa</span>
          </div>

          {/* Main Title */}
          <h1 style={{
            fontSize: '3.6rem',
            fontWeight: '800',
            lineHeight: 1.15,
            letterSpacing: '-1.5px',
            marginBottom: '24px',
            color: '#FFFFFF'
          }}>
            Identifique <span className="gradient-text">Oportunidades & Licitações</span> Antes da Concorrência
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '1.25rem',
            color: '#94A3B8',
            lineHeight: 1.6,
            maxWidth: '720px',
            margin: '0 auto 36px auto',
            fontWeight: '400'
          }}>
            Varremos 24 horas por dia diários oficiais, portais estaduais, redes corporativas e leilões. Nossa IA filtra apenas as oportunidades exatas para o seu faturamento.
          </p>

          {/* CTA Group */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '48px'
          }}>
            <button 
              className="btn-primary"
              onClick={onOpenTrialModal}
              style={{ padding: '16px 36px', fontSize: '1.05rem', borderRadius: '12px' }}
            >
              <span>Ativar Teste Grátis de 7 Dias</span>
              <ArrowRight size={20} />
            </button>

            <a 
              href="#simulador"
              className="btn-secondary"
              style={{ padding: '16px 28px', fontSize: '1.05rem', borderRadius: '12px', textDecoration: 'none' }}
            >
              <PlayCircle size={20} color="#00F2FE" />
              <span>Ver Simulador Ao Vivo</span>
            </a>
          </div>

          {/* Social Proof Pills */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            flexWrap: 'wrap',
            fontSize: '0.9rem',
            color: '#CBD5E1'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={18} color="#10B981" />
              <span>Sem cartão de crédito necessário</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={18} color="#00F2FE" />
              <span>Alertas imediatos no WhatsApp</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield size={18} color="#8B5CF6" />
              <span>100% de conformidade com LGPD</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
