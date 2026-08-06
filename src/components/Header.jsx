import React from 'react';
import { Send, ArrowRight, Radio } from 'lucide-react';

export default function Header({ onOpenTrialModal }) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'rgba(10, 12, 16, 0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.07)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '76px'
      }}>
        {/* Brand Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Radio style={{ color: '#34D399' }} size={20} />
          </div>
          <div>
            <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#FFF', letterSpacing: '-0.3px' }}>
              Radar<span style={{ color: '#34D399' }}>.freelance</span>
            </span>
          </div>
        </a>

        {/* Telegram Status Badge */}
        <div className="status-pill" style={{ display: 'flex' }}>
          <div className="dot-active"></div>
          <span>Robô Workana & Telegram: Operacional</span>
        </div>

        {/* Minimal Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <a href="#beneficios" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>
            Benefícios
          </a>
          <a href="#como-funciona" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>
            Como Funciona
          </a>
          <a href="#exemplo-alerta" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>
            Alerta no Telegram
          </a>
          <a href="#planos" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>
            Planos
          </a>
          <a href="#faq" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>
            FAQ
          </a>
        </nav>

        {/* CTAs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            className="btn-primary"
            onClick={onOpenTrialModal}
            style={{ padding: '10px 18px', fontSize: '0.88rem' }}
          >
            <Send size={15} />
            <span>Testar no Telegram</span>
          </button>
        </div>
      </div>
    </header>
  );
}
