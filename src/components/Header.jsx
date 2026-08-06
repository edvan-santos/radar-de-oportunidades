import React, { useState } from 'react';
import { Radar, ArrowRight, ShieldCheck, Menu, X, Sparkles } from 'lucide-react';

export default function Header({ onOpenTrialModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: 'rgba(7, 9, 14, 0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '80px'
      }}>
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(0,242,254,0.2) 0%, rgba(79,172,254,0.2) 100%)',
            border: '1px solid rgba(0, 242, 254, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(0, 242, 254, 0.3)'
          }}>
            <Radar style={{ color: '#00F2FE', animation: 'spin 12s linear infinite' }} size={24} />
          </div>
          <div>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: '#FFF', tracking: '-0.5px' }}>
              Radar<span style={{ color: '#00F2FE' }}>.AI</span>
            </span>
            <div style={{ fontSize: '0.65rem', color: '#94A3B8', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Radar de Oportunidades
            </div>
          </div>
        </a>

        {/* Status Indicator */}
        <div className="badge-pulse" style={{ display: 'none', mdDisplay: 'flex' }}>
          <div className="dot-pulse"></div>
          <span>IA Monitorando 24/7 (99.9% Uptime)</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="desktop-nav">
          <a href="#como-funciona" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', transition: 'color 0.2s' }}>
            Como Funciona
          </a>
          <a href="#recursos" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', transition: 'color 0.2s' }}>
            Recursos
          </a>
          <a href="#simulador" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', transition: 'color 0.2s' }}>
            Simulador ROI
          </a>
          <a href="#precos" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', transition: 'color 0.2s' }}>
            Planos
          </a>
          <a href="#faq" style={{ color: '#94A3B8', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', transition: 'color 0.2s' }}>
            FAQ
          </a>
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            className="btn-secondary" 
            onClick={onOpenTrialModal}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            Entrar
          </button>
          <button 
            className="btn-primary" 
            onClick={onOpenTrialModal}
          >
            <span>Testar Grátis</span>
            <ArrowRight size={16} />
          </button>

          {/* Mobile menu toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFF',
              cursor: 'pointer',
              display: 'none'
            }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
