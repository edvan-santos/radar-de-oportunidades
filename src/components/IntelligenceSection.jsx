import React from 'react';
import { CheckCircle2, AlertTriangle, DollarSign, Target, Cpu } from 'lucide-react';

export default function IntelligenceSection() {
  const cards = [
    {
      title: 'Oportunidade Boa',
      status: '✔ Cliente costuma contratar',
      detail: 'Histórico de 89% de projetos contratados e bom pagador.',
      icon: CheckCircle2,
      color: '#10B981',
      bgColor: 'rgba(16, 185, 129, 0.1)',
      borderColor: 'rgba(16, 185, 129, 0.3)'
    },
    {
      title: 'Baixa Concorrência',
      status: '⚡ Apenas 3 propostas enviadas',
      detail: 'Você chega nos primeiros minutos antes da onda de 40+ propostas.',
      icon: AlertTriangle,
      color: '#F59E0B',
      bgColor: 'rgba(245, 158, 11, 0.1)',
      borderColor: 'rgba(245, 158, 11, 0.3)'
    },
    {
      title: 'Excelente Ticket',
      status: '💰 R$ 3.500 – R$ 7.000',
      detail: 'Projeto acima da média de mercado para o seu nível de senioridade.',
      icon: DollarSign,
      color: '#34D399',
      bgColor: 'rgba(52, 211, 153, 0.1)',
      borderColor: 'rgba(52, 211, 153, 0.3)'
    },
    {
      title: 'Seu Perfil Perfeito',
      status: '🎯 Compatibilidade 96%',
      detail: 'Alinhamento exato de stack, palavras-chave e prazo exigido.',
      icon: Target,
      color: '#8B5CF6',
      bgColor: 'rgba(139, 92, 246, 0.1)',
      borderColor: 'rgba(139, 92, 246, 0.3)'
    }
  ];

  return (
    <section style={{ padding: '80px 0', background: 'rgba(18, 21, 28, 0.5)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 52px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <Cpu size={14} color="#34D399" />
            <span>Filtro Inteligente & Algoritmo de Decisão</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>
            Muito mais que um agregador: <br />
            <span className="gradient-text">O Radar Analisa Antes de Enviar</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.08rem' }}>
            Nossa inteligência cruza dados do histórico do cliente, nível de concorrência e o seu perfil para você investir tempo apenas em propostas com altíssima taxa de conversão.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid-4">
          {cards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '28px 24px',
                  border: `1px solid ${card.borderColor}`,
                  background: 'rgba(18, 21, 28, 0.85)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: card.bgColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '16px'
                  }}>
                    <IconComp size={20} color={card.color} />
                  </div>

                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#FFF', marginBottom: '8px' }}>
                    {card.title}
                  </h3>

                  <div style={{
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    color: card.color,
                    marginBottom: '10px',
                    background: card.bgColor,
                    padding: '6px 10px',
                    borderRadius: '6px',
                    display: 'inline-block'
                  }}>
                    {card.status}
                  </div>

                  <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: '1.5' }}>
                    {card.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
