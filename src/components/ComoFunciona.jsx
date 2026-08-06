import React from 'react';
import { Sliders, Send, Zap, ArrowRight, Check } from 'lucide-react';

export default function ComoFunciona({ onOpenTrialModal }) {
  const steps = [
    {
      num: '01',
      title: 'Defina Suas Habilidades & Filtros',
      description: 'Escolha suas tecnologias, palavras-chave de interesse e o orçamento mínimo que você aceita por projeto para evitar clientes leilão.',
      icon: Sliders
    },
    {
      num: '02',
      title: 'Conecte Seu Telegram com 1-Clique',
      description: 'Ative o robô diretamente no seu Telegram. Sem senhas de plataformas de freela, sem instalação de programas ou complicação.',
      icon: Send
    },
    {
      num: '03',
      title: 'Receba Alertas & Aplique Primeiro',
      description: 'Assim que um cliente posta no Workana, 99Freelas ou Upwork, o robô analisa o projeto e manda a notificação no seu celular em menos de 10s.',
      icon: Zap
    }
  ];

  return (
    <section id="como-funciona" style={{ padding: '80px 0', background: 'rgba(18, 21, 28, 0.4)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 56px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <span>Fluxo Simples & Rápido</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Como o <span className="gradient-text">Radar de Oportunidades</span> Funciona
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>
            Configure em 2 minutos e deixe nossa automação varrer a internet procurando os melhores contratos para você.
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
            <Send size={16} />
            <span>Ativar Meu Radar no Telegram Agora</span>
          </button>
        </div>

      </div>
    </section>
  );
}
