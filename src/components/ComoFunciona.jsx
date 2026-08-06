import React from 'react';
import { Sliders, Send, Zap, Check } from 'lucide-react';

export default function ComoFunciona({ onOpenTrialModal }) {
  const steps = [
    {
      num: '01',
      title: 'Varredura Contínua 24/7',
      description: 'Nosso robô monitora milhares de oportunidades publicadas todos os dias no Workana, 99Freelas e Upwork em tempo real.',
      icon: Sliders
    },
    {
      num: '02',
      title: 'Filtro Inteligente no Telegram',
      description: 'Filtramos 99% do ruído e enviamos no seu Telegram apenas os projetos compatíveis com suas habilidades e orçamento mínimo.',
      icon: Send
    },
    {
      num: '03',
      title: 'Proposta Primeiro = Contrato Fechado',
      description: 'Você recebe o alerta em segundos no celular, clica no link e envia sua proposta antes que dezenas de concorrentes descubram o projeto.',
      icon: Zap
    }
  ];

  return (
    <section id="como-funciona" style={{ padding: '80px 0', background: 'rgba(18, 21, 28, 0.4)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 56px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <span>Como Funciona</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Do Alerta ao <span className="gradient-text">Contrato Fechado</span> em 3 Passos
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>
            Configure em menos de 2 minutos e coloque a velocidade da tecnologia a favor do seu faturamento.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid-3" style={{ gap: '32px' }}>
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx}
                className="glass-card"
                style={{
                  padding: '36px 28px',
                  position: 'relative'
                }}
              >
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: '800',
                  color: 'rgba(52, 211, 153, 0.2)',
                  fontFamily: 'var(--font-mono)',
                  marginBottom: '16px'
                }}>
                  {step.num}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'rgba(52, 211, 153, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <IconComp size={20} color="#34D399" />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#FFF' }}>
                    {step.title}
                  </h3>
                </div>

                <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.6' }}>
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Bar */}
        <div style={{
          marginTop: '56px',
          textAlign: 'center'
        }}>
          <button
            className="btn-primary"
            onClick={onOpenTrialModal}
            style={{ padding: '14px 32px', borderRadius: '10px' }}
          >
            <Zap size={16} />
            <span>Ativar Meu Radar & Sair na Frente da Concorrência</span>
          </button>
        </div>

      </div>
    </section>
  );
}
