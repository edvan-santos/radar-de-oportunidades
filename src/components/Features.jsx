import React from 'react';
import { Zap, Target, Send, DollarSign, Sliders, Shield } from 'lucide-react';

export default function Features() {
  const benefits = [
    {
      icon: Zap,
      title: 'Velocidade de Resposta Implacável',
      description: 'Envie sua proposta nos primeiros 60 segundos após a publicação. Clientes no Workana e Upwork quase sempre fecham com os primeiros 5 propostos qualificados.',
      color: '#34D399'
    },
    {
      icon: Target,
      title: 'Filtro Inteligente de Pertinência',
      description: 'Sem spam ou notificações irrelevantes. Configure exatamente sua área (Desenvolvimento, Design, Copywriting, Tráfego) e receba só o que encaixa perfeitamente.',
      color: '#F59E0B'
    },
    {
      icon: Send,
      title: 'Notificação Nativa no Telegram',
      description: 'Chega de manter 15 abas abertas e ficar dando F5. Receba um alerta push limpo direto no seu celular ou desktop no instante que o cliente publica.',
      color: '#34D399'
    },
    {
      icon: DollarSign,
      title: 'Filtro por Orçamento Mínimo',
      description: 'Elimine propostas de clientes que querem leiloar preço. Defina o ticket mínimo por projeto para receber apenas propostas lucrativas.',
      color: '#F59E0B'
    },
    {
      icon: Sliders,
      title: 'Palavras-Chave e Stack Personalizados',
      description: 'Personalize filtros específicos como "Figma", "React", "Python", "WordPress" ou "Shopify". A IA monitora exatamente as tags da sua especialidade.',
      color: '#34D399'
    },
    {
      icon: Shield,
      title: 'Privacidade & Sem Senhas',
      description: 'Você não precisa fornecer senha de nenhuma plataforma. O robô monitora fontes públicas oficiais e envia os links diretos para você aplicar com segurança.',
      color: '#F59E0B'
    }
  ];

  return (
    <section id="beneficios" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 60px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <span>Proposta de Valor</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Por que os melhores freelancers usam o <span className="gradient-text">Radar?</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>
            Desenvolvido para quem quer parar de perder tempo procurando freelas e começar a fechar contratos de alto valor antes de todos.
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
