import React, { useState } from 'react';
import { Check, Send, Sparkles } from 'lucide-react';

export default function Pricing({ onOpenTrialModal }) {
  const [billingCycle, setBillingCycle] = useState('annual');

  const plans = [
    {
      name: 'Starter / Solo',
      badge: 'Para Iniciantes',
      description: 'Ideal para freelancers focados em 1 plataforma principal.',
      monthlyPrice: 29,
      annualPrice: 23,
      popular: false,
      features: [
        '1 Plataforma (Workana)',
        'Até 5 Palavras-Chave de Busca',
        'Alertas no Telegram em Tempo Real',
        'Links Diretos dos Projetos',
        'Suporte por e-mail'
      ]
    },
    {
      name: 'Freelancer Pro',
      badge: '🔥 MAIS ESCOLHIDO',
      description: 'A ferramenta essencial para quem vive de freelancing e quer os melhores projetos.',
      monthlyPrice: 59,
      annualPrice: 47,
      popular: true,
      features: [
        'Todas as Plataformas (Workana, 99Freelas, Upwork)',
        'Palavras-Chave Ilimitadas',
        'Filtro por Orçamento Mínimo',
        '⚡ Alertas em menos de 5 segundos',
        'Score de Compatibilidade por IA',
        'Canal Privado Exclusivo no Telegram',
        'Suporte Prioritário'
      ]
    },
    {
      name: 'Agência / Squad',
      badge: 'Para Equipes & Agências',
      description: 'Ideal para agências de desenvolvimento e equipes comerciais com múltiplos freelancers.',
      monthlyPrice: 119,
      annualPrice: 95,
      popular: false,
      features: [
        'Todas as Plataformas + Portais Especiais',
        'Palavras-Chave & Stacks Ilimitadas',
        'Até 5 Canais/Grupos no Telegram',
        'Acesso para múltiplos membros do time',
        'Exportação via Webhook / N8N',
        'Gerente de Suporte Dedicado'
      ]
    }
  ];

  return (
    <section id="planos" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <span>Investimento de Alto Retorno</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Escolha o Plano Ideal para a <span className="gradient-text">Sua Escala</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '32px' }}>
            1 único projeto fechado com a ajuda do Radar paga sua assinatura do ano inteiro.
          </p>

          {/* Toggle Mensal/Anual */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(18, 21, 28, 0.8)',
            padding: '5px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '8px 22px',
                borderRadius: '999px',
                border: 'none',
                background: billingCycle === 'monthly' ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                color: billingCycle === 'monthly' ? '#FFF' : '#94A3B8',
                fontWeight: '600',
                fontSize: '0.88rem',
                cursor: 'pointer'
              }}
            >
              Mensal
            </button>

            <button
              onClick={() => setBillingCycle('annual')}
              style={{
                padding: '8px 22px',
                borderRadius: '999px',
                border: 'none',
                background: billingCycle === 'annual' ? '#10B981' : 'transparent',
                color: billingCycle === 'annual' ? '#04120A' : '#94A3B8',
                fontWeight: '700',
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>Anual</span>
              <span style={{
                background: '#04120A',
                color: '#34D399',
                fontSize: '0.68rem',
                padding: '2px 6px',
                borderRadius: '4px',
                fontWeight: '800'
              }}>
                -20% OFF
              </span>
            </button>
          </div>

        </div>

        {/* Pricing Cards Grid */}
        <div className="grid-3" style={{ alignItems: 'stretch' }}>
          {plans.map((plan, idx) => {
            const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '36px 28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  border: plan.popular ? '2px solid #10B981' : '1px solid rgba(255,255,255,0.08)',
                  background: plan.popular ? 'linear-gradient(180deg, rgba(16,185,129,0.08) 0%, rgba(18,21,28,0.9) 100%)' : 'rgba(18, 21, 28, 0.7)'
                }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: '#10B981',
                    color: '#04120A',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    padding: '4px 16px',
                    borderRadius: '999px'
                  }}>
                    {plan.badge}
                  </div>
                )}

                <div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: '#FFF', marginBottom: '8px' }}>
                    {plan.name}
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.88rem', minHeight: '44px', marginBottom: '24px' }}>
                    {plan.description}
                  </p>

                  <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                      <span style={{ fontSize: '1.1rem', color: '#94A3B8', fontWeight: '600' }}>R$</span>
                      <span style={{ fontSize: '3rem', fontWeight: '800', color: '#FFF', fontFamily: 'var(--font-mono)' }}>
                        {price}
                      </span>
                      <span style={{ color: '#94A3B8', fontSize: '0.9rem' }}>/mês</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: '#CBD5E1' }}>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: plan.popular ? 'rgba(52, 211, 153, 0.2)' : 'rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px'
                        }}>
                          <Check size={12} color={plan.popular ? '#34D399' : '#10B981'} />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  className={plan.popular ? 'btn-primary' : 'btn-secondary'}
                  onClick={onOpenTrialModal}
                  style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '10px' }}
                >
                  <Send size={15} />
                  <span>Testar 7 Dias Grátis</span>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
