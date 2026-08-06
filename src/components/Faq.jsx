import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'Como funciona o período de teste grátis de 7 dias?',
      a: 'Você cadastra sua empresa em 1 minuto e ganha acesso imediato a todas as funcionalidades do plano Pro por 7 dias. Não exigimos cartão de crédito para iniciar o teste.'
    },
    {
      q: 'Quais fontes o Radar de Oportunidades monitora?',
      a: 'Nossa inteligência monitora 24h por dia o Portal Nacional de Contratações Públicas (PNCP), ComprasGov, Licitações-e (Banco do Brasil), mais de 3.000 Diários Oficiais municipais/estaduais, portais de leilões e redes de dados B2B.'
    },
    {
      q: 'Como funcionam os alertas no WhatsApp?',
      a: 'Assim que nossa IA detecta um edital ou lead compatível com suas palavras-chave e CNAEs, enviamos um resumo direto no seu WhatsApp com o título, valor estimado, localização e link direto para o edital.'
    },
    {
      q: 'A IA realmente lê e resume editais complexos em PDF?',
      a: 'Sim! Nossa IA foi treinada especificamente para termos jurídicos de licitações. Ela analisa documentos com centenas de páginas e extrai instantaneamente: objeto, valor estimado, prazo de entrega, atestados técnicos exigidos e garantias.'
    },
    {
      q: 'Posso integrar as oportunidades com meu CRM?',
      a: 'Sim, nos planos Pro e Enterprise disponibilizamos integrações nativas e webhooks para enviar novos leads automaticamente para HubSpot, Pipedrive, Salesforce, N8N, Zapier ou seu próprio banco de dados.'
    },
    {
      q: 'Posso cancelar minha assinatura a qualquer momento?',
      a: 'Com certeza. Não há contrato de fidelidade no plano mensal. Você pode cancelar ou alterar seu plano diretamente pelo painel a qualquer momento com 1 clique.'
    }
  ];

  return (
    <section id="faq" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="badge-pulse" style={{ marginBottom: '16px' }}>
            <HelpCircle size={16} color="#00F2FE" />
            <span>Tire Suas Dúvidas</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>
            Perguntas <span className="gradient-text">Frequentes</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.1rem' }}>
            Tudo o que você precisa saber sobre a plataforma, fontes e automações.
          </p>
        </div>

        {/* Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px',
                  cursor: 'pointer',
                  border: isOpen ? '1px solid rgba(0, 242, 254, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                  background: isOpen ? 'rgba(0, 242, 254, 0.04)' : 'rgba(15, 23, 42, 0.6)'
                }}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#FFF' }}>
                    {faq.q}
                  </h3>
                  <ChevronDown
                    size={20}
                    color={isOpen ? '#00F2FE' : '#94A3B8'}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease'
                    }}
                  />
                </div>

                {isOpen && (
                  <div style={{
                    marginTop: '16px',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    color: '#CBD5E1',
                    fontSize: '0.98rem',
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
