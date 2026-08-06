import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'Quais plataformas de freelancing o Radar monitora?',
      a: 'Nosso robô varre 24 horas por dia o Workana, 99Freelas, Upwork, Catho Freelancer e portais privados de projetos. Novas plataformas são adicionadas continuamente.'
    },
    {
      q: 'Preciso fornecer a senha das minhas contas no Workana ou Upwork?',
      a: 'Jamais! O Radar de Oportunidades não solicita senhas nem acessa sua conta pessoal. Monitoramos as publicações de projetos via APIs e feeds públicos e apenas enviamos os links diretos para você aplicar.'
    },
    {
      q: 'Como chegam as notificações no Telegram?',
      a: 'Com 1-clique você ativa nosso Bot oficial no seu Telegram. Cada alerta chega como uma mensagem formatada contendo: título do projeto, plataforma, orçamento estimado, tecnologias exigidas e o botão para aplicar.'
    },
    {
      q: 'Como funciona o filtro por palavras-chave e valor mínimo?',
      a: 'No seu painel, você especifica sua stack (ex: React, Figma, Copywriting) e define um orçamento mínimo por projeto (ex: R$ 1.000,00). O robô descarta automaticamente projetos de baixo valor ou fora do seu interesse.'
    },
    {
      q: 'Como funciona o período de teste grátis de 7 dias?',
      a: 'Você ativa o robô em 1 minuto pelo Telegram e testa todas as funcionalidades do plano Pro por 7 dias sem precisar cadastrar cartão de crédito.'
    },
    {
      q: 'Posso cancelar minha assinatura a qualquer momento?',
      a: 'Sim. Não temos contrato de fidelidade nem multas. Você pode cancelar sua assinatura com apenas 1 clique pelo próprio Telegram ou painel.'
    }
  ];

  return (
    <section id="faq" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <HelpCircle size={14} color="#34D399" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Perguntas <span className="gradient-text">Frequentes</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>
            Entenda como nossa automação acelera a captação dos seus melhores freelas.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px',
                  cursor: 'pointer',
                  border: isOpen ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                  background: isOpen ? 'rgba(52, 211, 153, 0.04)' : 'rgba(18, 21, 28, 0.6)'
                }}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#FFF' }}>
                    {faq.q}
                  </h3>
                  <ChevronDown
                    size={18}
                    color={isOpen ? '#34D399' : '#94A3B8'}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease'
                    }}
                  />
                </div>

                {isOpen && (
                  <div style={{
                    marginTop: '14px',
                    paddingTop: '14px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    color: '#CBD5E1',
                    fontSize: '0.95rem',
                    lineHeight: '1.6'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
