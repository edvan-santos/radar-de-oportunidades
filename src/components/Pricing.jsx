import React, { useState } from 'react';
import { Check, Send, Zap, Sparkles } from 'lucide-react';

export default function Pricing({ onOpenTrialModal }) {
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annual'

  return (
    <section id="planos" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <span>Planos Sem Pegadinhas</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>
            Comece Grátis ou Evolua para o <span className="gradient-text">Premium</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '32px' }}>
            1 único contrato fechado com o Radar paga a assinatura Premium do ano inteiro.
          </p>

          {/* Toggle Mensal / Anual */}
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
              Mensal (R$ 9,90/mês)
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
              <span>Anual (R$ 99/ano)</span>
              <span style={{
                background: '#04120A',
                color: '#34D399',
                fontSize: '0.68rem',
                padding: '2px 6px',
                borderRadius: '4px',
                fontWeight: '800'
              }}>
                2 MESES GRÁTIS
              </span>
            </button>
          </div>

        </div>

        {/* 2-Tier Pricing Grid requested by User */}
        <div className="grid-2" style={{ maxWidth: '880px', margin: '0 auto', gap: '32px', alignItems: 'stretch' }}>
          
          {/* Plano Gratuito */}
          <div
            className="glass-card"
            style={{
              padding: '36px 30px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              background: 'rgba(18, 21, 28, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div>
              <span style={{ fontSize: '0.8rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700' }}>
                Entrada
              </span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#FFF', marginTop: '4px', marginBottom: '8px' }}>
                Plano Gratuito
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', marginBottom: '24px' }}>
                Ideal para testar o serviço e receber os primeiros alertas no seu Telegram.
              </p>

              <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '3rem', fontWeight: '800', color: '#FFF', fontFamily: 'var(--font-mono)' }}>
                    R$ 0
                  </span>
                  <span style={{ color: '#94A3B8', fontSize: '0.9rem' }}>/para sempre</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span><strong>Até 2 projetos/dia</strong> diretamente no Telegram</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span>Acesso às categorias principais</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span>Alertas no Telegram</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#64748B' }}>
                  <span style={{ fontSize: '1.1rem' }}>-</span>
                  <span>Sem filtro de Cliente Ouro</span>
                </div>
              </div>
            </div>

            <button
              className="btn-secondary"
              onClick={onOpenTrialModal}
              style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '10px' }}
            >
              <span>Começar Gratuitamente</span>
            </button>
          </div>

          {/* Plano Premium */}
          <div
            className="glass-card"
            style={{
              padding: '36px 30px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              border: '2px solid #10B981',
              background: 'linear-gradient(180deg, rgba(16,185,129,0.1) 0%, rgba(18,21,28,0.9) 100%)',
              boxShadow: '0 0 30px rgba(16,185,129,0.15)'
            }}
          >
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
              🔥 MAIS RECOMENDADO
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: '#34D399', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '700' }}>
                Acesso Total
              </span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#FFF', marginTop: '4px', marginBottom: '8px' }}>
                Plano Premium
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', marginBottom: '24px' }}>
                Para freelancers e agências que querem sair na frente da concorrência e fechar mais contratos.
              </p>

              <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '1.2rem', color: '#94A3B8', fontWeight: '600' }}>R$</span>
                  <span style={{ fontSize: '3rem', fontWeight: '800', color: '#FFF', fontFamily: 'var(--font-mono)' }}>
                    {billingCycle === 'annual' ? '8,25' : '9,90'}
                  </span>
                  <span style={{ color: '#94A3B8', fontSize: '0.9rem' }}>/mês</span>
                </div>
                <span style={{ fontSize: '0.78rem', color: '#34D399', fontWeight: '600', display: 'block', marginTop: '4px' }}>
                  {billingCycle === 'annual' ? 'Faturado anualmente R$ 99/ano (2 meses grátis)' : 'Faturamento mensal simples'}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#FFF', fontWeight: '600' }}>
                  <Check size={16} color="#34D399" />
                  <span><strong>Tudo ilimitado</strong> (Sem limite diário de projetos)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span>Palavras-chave & Stacks ilimitadas</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span>Alertas instantâneos no Telegram (&lt; 5 segundos)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span>Filtro de <strong>Cliente Ouro</strong> & Rating de contratação</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span>Score de Compatibilidade por IA</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#CBD5E1' }}>
                  <Check size={16} color="#34D399" />
                  <span>Resumo diário inteligente no Telegram</span>
                </div>
              </div>
            </div>

            <button
              className="btn-primary"
              onClick={onOpenTrialModal}
              style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '10px' }}
            >
              <Zap size={16} />
              <span>Ativar Meu Radar Premium</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
