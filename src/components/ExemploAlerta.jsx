import React, { useState } from 'react';
import { Send, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ExemploAlerta({ onOpenTrialModal }) {
  const [activeCategory, setActiveCategory] = useState('ti');

  const alertExamples = {
    ti: {
      category: 'TI e Programação',
      platform: 'WORKANA PRO',
      platformColor: '#F59E0B',
      title: '💻 Criação de Dashboard Web SaaS em React + Node.js',
      description: 'Precisamos de um desenvolvedor experiente para criar um painel administrativo com integração de pagamentos via Stripe e webhook.',
      budget: 'R$ 4.500,00 – R$ 7.500,00',
      time: 'Há 14 segundos',
      match: 99,
      clientRating: '★★★★☆',
      clientHireRate: '89% dos projetos contratados',
      proposalsCount: '3 propostas enviadas',
      chance: 'Alta 🔥',
      tags: ['React', 'Node.js', 'Stripe API', 'TypeScript']
    },
    design: {
      category: 'Design e Multimedia',
      platform: 'WORKANA PRO',
      platformColor: '#F59E0B',
      title: '🎨 Redesign Completo de App Mobile iOS/Android no Figma',
      description: 'Buscamos designer UI/UX para criar Design System e telas em alta fidelidade para app fintech de investimentos. Entregar protótipo navegável.',
      budget: 'R$ 3.800,00 – R$ 6.000,00',
      time: 'Há 28 segundos',
      match: 97,
      clientRating: '★★★★★',
      clientHireRate: '94% dos projetos contratados',
      proposalsCount: '2 propostas enviadas',
      chance: 'Alta 🔥',
      tags: ['Figma', 'UI/UX', 'Design System', 'Mobile']
    },
    traducao: {
      category: 'Tradução e conteúdos',
      platform: 'WORKANA PRO',
      platformColor: '#F59E0B',
      title: '✍️ Tradução e Localização de E-book Técnico (Inglês para Português)',
      description: 'Buscamos tradutor com experiência em tecnologia e negócios para traduzir e-book de 80 páginas de Inteligência Artificial aplicada.',
      budget: 'R$ 1.800,00 – R$ 3.200,00',
      time: 'Há 32 segundos',
      match: 95,
      clientRating: '★★★★☆',
      clientHireRate: '88% dos projetos contratados',
      proposalsCount: '2 propostas enviadas',
      chance: 'Alta 🔥',
      tags: ['Tradução', 'Inglês/PT-BR', 'E-book', 'Localização']
    },
    marketing: {
      category: 'Marketing e Vendas',
      platform: '99FREELAS',
      platformColor: '#10B981',
      title: '📈 Escrita de VSL + Gestão de Campanhas de Tráfego Pago (Meta & Google)',
      description: 'Contratação de especialista em marketing para criar estratégia de tráfego pago e landing page de alta conversão para infoproduto.',
      budget: 'R$ 3.000,00 – R$ 5.000,00',
      time: 'Há 45 segundos',
      match: 96,
      clientRating: '★★★★☆',
      clientHireRate: '85% dos projetos contratados',
      proposalsCount: '4 propostas enviadas',
      chance: 'Alta 🔥',
      tags: ['Tráfego Pago', 'Meta Ads', 'Google Ads', 'Vendas']
    },
    suporte: {
      category: 'Suporte Administrativo',
      platform: 'WORKANA PRO',
      platformColor: '#F59E0B',
      title: '📋 Assistente Virtual para Atendimento e Organização de CRM',
      description: 'Procuramos assistente virtual para gestão de e-mails, agendamento de reuniões e atualização diária de leads no CRM HubSpot.',
      budget: 'R$ 2.000,00 – R$ 3.500,00 /mês',
      time: 'Há 1 minuto',
      match: 94,
      clientRating: '★★★★★',
      clientHireRate: '92% dos projetos contratados',
      proposalsCount: '3 propostas enviadas',
      chance: 'Alta 🔥',
      tags: ['Assistente Virtual', 'HubSpot', 'Atendimento', 'Admin']
    },
    juridico: {
      category: 'Jurídico',
      platform: 'WORKANA PRO',
      platformColor: '#F59E0B',
      title: '⚖️ Elaboração de Termos de Uso, Política de Privacidade & Contratos SaaS',
      description: 'Advogado(a) especialista em Direito Digital para adequação à LGPD, termos de serviço e contrato social para startup de tecnologia.',
      budget: 'R$ 2.800,00 – R$ 4.500,00',
      time: 'Há 1 minuto',
      match: 98,
      clientRating: '★★★★★',
      clientHireRate: '90% dos projetos contratados',
      proposalsCount: '1 proposta enviada',
      chance: 'Extrema 🚀',
      tags: ['Direito Digital', 'LGPD', 'Termos de Uso', 'Contratos']
    },
    financas: {
      category: 'Finanças e Administração',
      platform: 'WORKANA PRO',
      platformColor: '#F59E0B',
      title: '📊 Planejamento Financeiro, Modelagem de Valuation e DRE para Startup',
      description: 'Profissional de finanças para estruturar DRE projetada, fluxo de caixa e modelo de valuation para rodada de captação com investidores.',
      budget: 'R$ 4.000,00 – R$ 6.500,00',
      time: 'Há 2 minutos',
      match: 96,
      clientRating: '★★★★☆',
      clientHireRate: '87% dos projetos contratados',
      proposalsCount: '2 propostas enviadas',
      chance: 'Alta 🔥',
      tags: ['Finanças', 'Valuation', 'DRE', 'Modelagem']
    },
    engenharia: {
      category: 'Engenharia e Manufatura',
      platform: 'UPWORK',
      platformColor: '#8B5CF6',
      title: '🏗️ Projeto Estrutural e Modelagem BIM/AutoCAD para Galpão Industrial',
      description: 'Engenheiro civil/calculista para desenvolvimento de projeto estrutural em metálica e alvenaria com emissão de ART e pranchas 3D.',
      budget: 'R$ 5.500,00 – R$ 9.000,00',
      time: 'Há 2 minutos',
      match: 97,
      clientRating: '★★★★★',
      clientHireRate: '95% dos projetos contratados',
      proposalsCount: '1 proposta enviada',
      chance: 'Extrema 🚀',
      tags: ['Engenharia Civil', 'AutoCAD', 'BIM', 'Estrutura']
    }
  };

  const current = alertExamples[activeCategory];

  return (
    <section id="exemplo-alerta" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <Send size={14} color="#34D399" />
            <span>Categorias Oficiais Workana</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Veja Exemplo por <span className="gradient-text">Categoria de Projeto</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>
            Selecione sua categoria oficial e veja como o robô analisa o cliente, concorrência e chance de fechamento no Telegram.
          </p>
        </div>

        {/* Category Tabs (Workana exact match list) */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '40px',
          maxWidth: '960px',
          margin: '0 auto 40px auto'
        }}>
          {[
            { id: 'ti', label: '💻 TI e Programação' },
            { id: 'design', label: '🎨 Design e Multimedia' },
            { id: 'traducao', label: '✍️ Tradução e conteúdos' },
            { id: 'marketing', label: '📈 Marketing e Vendas' },
            { id: 'suporte', label: '📋 Suporte Administrativo' },
            { id: 'juridico', label: '⚖️ Jurídico' },
            { id: 'financas', label: '📊 Finanças e Administração' },
            { id: 'engenharia', label: '🏗️ Engenharia e Manufatura' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '10px 18px',
                borderRadius: '999px',
                border: activeCategory === cat.id ? '1px solid #34D399' : '1px solid rgba(255,255,255,0.08)',
                background: activeCategory === cat.id ? 'rgba(52, 211, 153, 0.12)' : 'rgba(18, 21, 28, 0.6)',
                color: activeCategory === cat.id ? '#34D399' : '#94A3B8',
                fontWeight: '600',
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Enriched Telegram Card */}
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div className="telegram-card" style={{ padding: '28px' }}>
            
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', paddingBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#0088CC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Send size={18} color="#FFF" />
                </div>
                <div>
                  <span style={{ fontWeight: '700', fontSize: '0.95rem', color: '#FFF' }}>Radar de Oportunidades</span>
                  <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block' }}>categoria: {current.category}</span>
                </div>
              </div>
              <span style={{
                fontSize: '0.78rem',
                background: 'rgba(52, 211, 153, 0.15)',
                color: '#34D399',
                padding: '4px 10px',
                borderRadius: '6px',
                fontWeight: '700',
                fontFamily: 'var(--font-mono)'
              }}>
                🎯 {current.match}% Compatibilidade
              </span>
            </div>

            {/* Bubble */}
            <div className="telegram-bubble">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#94A3B8', marginBottom: '10px' }}>
                <span style={{ color: current.platformColor, fontWeight: '700' }}>🏛️ {current.platform}</span>
                <span>⏱️ Publicado {current.time}</span>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#FFF', marginBottom: '10px', lineHeight: '1.3' }}>
                {current.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: '1.6', marginBottom: '16px' }}>
                {current.description}
              </p>

              {/* Rich Intelligence Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '10px',
                padding: '12px',
                background: 'rgba(10, 12, 16, 0.7)',
                borderRadius: '10px',
                border: '1px solid rgba(255,255,255,0.06)',
                marginBottom: '16px',
                fontSize: '0.82rem'
              }}>
                <div>
                  <span style={{ color: '#64748B', display: 'block', fontSize: '0.75rem' }}>Cliente Ouro</span>
                  <strong style={{ color: '#F59E0B' }}>{current.clientRating}</strong>
                  <span style={{ display: 'block', color: '#94A3B8', fontSize: '0.72rem' }}>{current.clientHireRate}</span>
                </div>

                <div>
                  <span style={{ color: '#64748B', display: 'block', fontSize: '0.75rem' }}>Concorrência</span>
                  <strong style={{ color: '#34D399' }}>{current.proposalsCount}</strong>
                  <span style={{ display: 'block', color: '#94A3B8', fontSize: '0.72rem' }}>Poucos concorrentes</span>
                </div>

                <div>
                  <span style={{ color: '#64748B', display: 'block', fontSize: '0.75rem' }}>Chance Contratação</span>
                  <strong style={{ color: '#34D399', fontSize: '0.9rem' }}>{current.chance}</strong>
                  <span style={{ display: 'block', color: '#94A3B8', fontSize: '0.72rem' }}>Alta aprovação</span>
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                {current.tags.map((t, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.75rem',
                    background: 'rgba(255,255,255,0.06)',
                    color: '#94A3B8',
                    padding: '3px 8px',
                    borderRadius: '4px'
                  }}>
                    #{t}
                  </span>
                ))}
              </div>

              {/* Budget */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '12px',
                borderTop: '1px dashed rgba(255,255,255,0.1)',
                fontSize: '0.9rem'
              }}>
                <span style={{ color: '#94A3B8' }}>Orçamento Estimado:</span>
                <span style={{ color: '#34D399', fontWeight: '800', fontFamily: 'var(--font-mono)', fontSize: '1.05rem' }}>
                  {current.budget}
                </span>
              </div>
            </div>

            {/* Action */}
            <div style={{ marginTop: '20px' }}>
              <button
                className="btn-primary"
                onClick={onOpenTrialModal}
                style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '10px' }}
              >
                <span>Quero Receber Projetos Agora</span>
                <ArrowUpRight size={18} />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
