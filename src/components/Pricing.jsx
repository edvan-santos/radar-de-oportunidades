import React, { useState } from 'react';
import { Check, Zap, Sparkles, ShieldCheck } from 'lucide-react';

export default function Pricing({ onOpenTrialModal }) {
  const [billingCycle, setBillingCycle] = useState('annual'); // 'monthly' | 'annual'

  const plans = [
    {
      name: 'Starter / Bronze',
      badge: 'Para Pequenos Negócios',
      description: 'Ideal para quem está começando a participar de licitações e quer monitoramento básico.',
      monthlyPrice: 197,
      annualPrice: 157,
      popular: false,
      features: [
        '1 Segmento de Atuação',
        'Até 10 Palavras-Chave de Busca',
        'Monitoramento 1x ao dia (Diários Oficiais)',
        'Alertas por E-mail',
        'Download direto de Editais',
        'Suporte por e-mail'
      ]
    },
    {
      name: 'Pro / Prata',
      badge: '🔥 MAIS POPULAR',
      description: 'A escolha ideal para empresas que buscam alta performance e alertas em tempo real.',
      monthlyPrice: 397,
      annualPrice: 317,
      popular: true,
      features: [
        '3 Segmentos de Atuação Simultâneos',
        'Palavras-Chave Ilimitadas',
        'Varredura em Tempo Real (24/7)',
        '⚡ Alertas Instantâneos no WhatsApp',
        '📄 Leitor de Editais em PDF com IA',
        'Scoring de Match por CNPJ',
        'Integração CRM & Webhook',
        'Suporte Prioritário no WhatsApp'
      ]
    },
    {
      name: 'Enterprise / Ouro',
      badge: 'Para Corporações & Assessorias',
      description: 'Solução sob medida para departamentos comerciais de grande porte e consultorias.',
      monthlyPrice: 897,
      annualPrice: 717,
      popular: false,
      features: [
        'Segmentos & CNPJs Ilimitados',
        'Varredura Ultra-Rápida (< 1 min)',
        'IA de Análise de Impugnação & Recursos',
        'Exportação ilimitada via API / Webhook',
        'Pipeline Kanban Integrado de Licitações',
        'Gerente de Conta & IA Exclusivos',
        'Treinamento por Atestado Técnico',
        'SLA de Suporte de 1 hora'
      ]
    }
  ];

  return (
    <section id="precos" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px auto' }}>
          <div className="badge-pulse" style={{ marginBottom: '16px' }}>
            <span>Planos Flexíveis</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>
            Invista em quem traz <span className="gradient-text">Retorno Real</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.1rem', marginBottom: '32px' }}>
            Escolha o plano ideal para a escala da sua empresa. Todos os planos incluem 7 dias de teste totalmente grátis.
          </p>

          {/* Monthly / Annual Toggle */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(15, 23, 42, 0.8)',
            padding: '6px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '8px 24px',
                borderRadius: '999px',
                border: 'none',
                background: billingCycle === 'monthly' ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                color: billingCycle === 'monthly' ? '#FFF' : '#94A3B8',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              Mensal
            </button>

            <button
              onClick={() => setBillingCycle('annual')}
              style={{
                padding: '8px 24px',
                borderRadius: '999px',
                border: 'none',
                background: billingCycle === 'annual' ? 'linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)' : 'transparent',
                color: billingCycle === 'annual' ? '#07090E' : '#94A3B8',
                fontWeight: '700',
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>Anual</span>
              <span style={{
                background: '#07090E',
                color: '#00F2FE',
                fontSize: '0.7rem',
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
                  padding: '36px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  border: plan.popular ? '2px solid #00F2FE' : '1px solid rgba(255,255,255,0.08)',
                  background: plan.popular ? 'linear-gradient(180deg, rgba(0,242,254,0.08) 0%, rgba(15,23,42,0.9) 100%)' : 'rgba(15, 23, 42, 0.7)',
                  boxShadow: plan.popular ? '0 0 35px rgba(0,242,254,0.2)' : 'none'
                }}
              >
                {plan.popular && (
                  <div style={{
                    position: 'absolute',
                    top: '-14px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #00F2FE 0%, #4FACFE 100%)',
                    color: '#07090E',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    padding: '4px 16px',
                    borderRadius: '999px',
                    letterSpacing: '0.5px'
                  }}>
                    {plan.badge}
                  </div>
                )}

                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#FFF', marginBottom: '8px' }}>
                    {plan.name}
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.88rem', minHeight: '44px', marginBottom: '24px' }}>
                    {plan.description}
                  </p>

                  {/* Price Tag */}
                  <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                      <span style={{ fontSize: '1.2rem', color: '#94A3B8', fontWeight: '600' }}>R$</span>
                      <span style={{ fontSize: '3rem', fontWeight: '800', color: '#FFF', fontFamily: 'var(--font-mono)' }}>
                        {price}
                      </span>
                      <span style={{ color: '#94A3B8', fontSize: '0.9rem' }}>/mês</span>
                    </div>
                    {billingCycle === 'annual' && (
                      <span style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: '600' }}>
                        Faturado anualmente (Economia de R$ {(plan.monthlyPrice - plan.annualPrice) * 12}/ano)
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                        <div style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: plan.popular ? 'rgba(0,242,254,0.2)' : 'rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px'
                        }}>
                          <Check size={12} color={plan.popular ? '#00F2FE' : '#10B981'} />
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
                  <span>Começar Teste de 7 Dias</span>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
