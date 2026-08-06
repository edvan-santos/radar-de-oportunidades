import React, { useState } from 'react';
import { Send, CheckCircle2, ArrowUpRight, Sparkles } from 'lucide-react';

export default function ExemploAlerta({ onOpenTrialModal }) {
  const [activeCategory, setActiveCategory] = useState('dev');

  const alertExamples = {
    dev: {
      category: 'Desenvolvimento Web / SaaS',
      platform: 'WORKANA',
      platformColor: '#F59E0B',
      title: '💻 Criação de Dashboard Web SaaS em React + Node.js',
      description: 'Precisamos de um desenvolvedor experiente para criar um painel administrativo com integração de pagamentos via Stripe e webhook. Código limpo e TypeScript.',
      budget: 'R$ 4.500,00 – R$ 7.500,00',
      time: 'Há 14 segundos',
      match: 99,
      tags: ['React', 'Node.js', 'Stripe API', 'TypeScript']
    },
    design: {
      category: 'UI/UX & Mobile Design',
      platform: 'WORKANA',
      platformColor: '#F59E0B',
      title: '🎨 Redesign Completo de App Mobile iOS/Android no Figma',
      description: 'Buscamos designer UI/UX para criar Design System e telas em alta fidelidade para app fintech de investimentos. Entregar protótipo navegável.',
      budget: 'R$ 3.800,00 – R$ 6.000,00',
      time: 'Há 28 segundos',
      match: 97,
      tags: ['Figma', 'UI/UX', 'Design System', 'Mobile']
    },
    copy: {
      category: 'Copywriting & Vendas',
      platform: '99FREELAS',
      platformColor: '#10B981',
      title: '✍️ Escrita de VSL + Página de Vendas para Lançamento',
      description: 'Contratação de copywriter sênior para estruturar script de vídeo de vendas (15 min) e landing page de alta conversão para infoproduto.',
      budget: 'R$ 2.500,00 – R$ 4.200,00',
      time: 'Há 45 segundos',
      match: 96,
      tags: ['Copywriting', 'VSL', 'Landing Page', 'Vendas']
    },
    data: {
      category: 'Python, IA & Automação',
      platform: 'UPWORK',
      platformColor: '#8B5CF6',
      title: '🐍 Script de Web Scraping & Automação de Dados em Python',
      description: 'Desenvolvimento de automação em Python (Playwright / Selenium) para extração periódica de dados de e-commerce com envio para banco PostgreSQL.',
      budget: 'USD $800,00 – $1.500,00 (~R$ 7.500)',
      time: 'Há 1 minuto',
      match: 98,
      tags: ['Python', 'Web Scraping', 'PostgreSQL', 'Automação']
    }
  };

  const current = alertExamples[activeCategory];

  return (
    <section id="exemplo-alerta" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
          <div className="status-pill" style={{ marginBottom: '16px' }}>
            <Send size={14} color="#34D399" />
            <span>Demonstração do Alerta em Tempo Real</span>
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '16px' }}>
            Veja exatamente como a <span className="gradient-text">Notificação Chega</span> no Telegram
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>
            Formatado para leitura instantânea no celular. Todas as informações essenciais na sua tela sem poluição.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '40px'
        }}>
          {[
            { id: 'dev', label: '💻 Desenvolvimento' },
            { id: 'design', label: '🎨 Design UI/UX' },
            { id: 'copy', label: '✍️ Copywriting' },
            { id: 'data', label: '🐍 Python & IA' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '10px 22px',
                borderRadius: '999px',
                border: activeCategory === cat.id ? '1px solid #34D399' : '1px solid rgba(255,255,255,0.08)',
                background: activeCategory === cat.id ? 'rgba(52, 211, 153, 0.12)' : 'rgba(18, 21, 28, 0.6)',
                color: activeCategory === cat.id ? '#34D399' : '#94A3B8',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Telegram Card Mockup */}
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div className="telegram-card" style={{ padding: '28px' }}>
            
            {/* Telegram Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#0088CC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Send size={18} color="#FFF" />
                </div>
                <div>
                  <span style={{ fontWeight: '700', fontSize: '0.95rem', color: '#FFF' }}>Bot Radar de Oportunidades</span>
                  <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block' }}>Canal Privado • Notificação Push Ativa</span>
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
                {current.match}% Match IA
              </span>
            </div>

            {/* Telegram Message Bubble */}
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

              {/* Tags */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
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

              {/* Budget Row */}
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

            {/* Interactive Button */}
            <div style={{ marginTop: '20px' }}>
              <button
                className="btn-primary"
                onClick={onOpenTrialModal}
                style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '10px' }}
              >
                <span>Enviar Proposta no {current.platform}</span>
                <ArrowUpRight size={18} />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
