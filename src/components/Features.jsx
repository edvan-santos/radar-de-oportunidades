import React from 'react';
import { Zap, Target, TrendingUp, DollarSign, Sliders, Shield } from 'lucide-react';

export default function Features() {
  const benefits = [
    {
      icon: TrendingUp,
      title: '5x Mais Chances de Fechar o Contrato',
      description: 'Pesquisas mostram que 80% dos clientes no Workana e Upwork contratam um dos primeiros 3 freelancers que enviam proposta. Quem chega primeiro leva o projeto.',
      color: '#34D399'
    },
    {
      icon: Zap,
      title: 'Alertas em Segundos no Telegram',
      description: 'Enquanto seus concorrentes entram na plataforma horas depois, você recebe a notificação push no seu celular no exato segundo em que o projeto é publicado.',
      color: '#F59E0B'
    },
    {
      icon: Target,
      title: 'Filtro Sem Ruído: Apenas o Que Interessa',
      description: 'Sem spam ou notificações irrelevantes. Configure sua stack e orçamento mínimo para ver apenas os projetos com maior probabilidade de fechamento.',
      color: '#34D399'
    },
    {
      icon: DollarSign,
      title: 'Maximize Seu Valor Hora (Sem Leilão de Preço)',
      description: 'Elimine propostas baratas. Defina o ticket mínimo por projeto e foque seu tempo apenas em clientes com orçamento real dispostos a pagar o seu valor.',
      color: '#F59E0B'
    },
    {
      icon: Sliders,
      title: 'Varredura Personalizada por Perfil',
      description: 'Monitore exatamente as tecnologias que você domina (React, Figma, Python, Copywriting). A automação cuida da busca enquanto você trabalha.',
      color: '#34D399'
    },
    {
      icon: Shield,
      title: 'Zero Perda de Tempo F5 nas Plataformas',
      description: 'Pare de desperdiçar horas atualizando feeds manualmente. O robô trabalha 24/7 para que você dedique seu tempo apenas a fechar e entregar projetos.',
      color: '#F59E0B'
    }
  ];

  return (
    <section id="beneficios" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 60px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <span>O Poder do Timing</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Por que chegar primeiro <span className="gradient-text">multiplica seu faturamento?</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>
            No mercado de freelancing, velocidade é conversão. Quem envia proposta primeiro ganha a atenção total do cliente.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid-3">
          {benefits.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={idx}
                className="glass-card"
                style={{
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}
              >
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  background: `${item.color}15`,
                  border: `1px solid ${item.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconComponent size={22} color={item.color} />
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#FFF' }}>
                  {item.title}
                </h3>

                <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.6' }}>
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
