import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import IntelligenceSection from './components/IntelligenceSection';
import Features from './components/Features';
import ComoFunciona from './components/ComoFunciona';
import ExemploAlerta from './components/ExemploAlerta';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import LeadModal from './components/LeadModal';
import { Radio } from 'lucide-react';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#0A0C10' }}>
      {/* Header */}
      <Header onOpenTrialModal={handleOpenModal} />
      
      {/* Main Page Sections */}
      <main style={{ flex: 1 }}>
        <Hero onOpenTrialModal={handleOpenModal} />
        <IntelligenceSection />
        <Features />
        <ComoFunciona onOpenTrialModal={handleOpenModal} />
        <ExemploAlerta onOpenTrialModal={handleOpenModal} />
        <Pricing onOpenTrialModal={handleOpenModal} />
        <Faq />
      </main>

      {/* Footer Minimalista */}
      <footer style={{
        background: '#06070A',
        borderTop: '1px solid rgba(255, 255, 255, 0.07)',
        padding: '60px 0 30px 0',
        color: '#94A3B8'
      }}>
        <div className="container">
          <div className="grid-4" style={{ marginBottom: '40px', gap: '32px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <Radio size={20} color="#34D399" />
                <span style={{ fontSize: '1.15rem', fontWeight: '800', color: '#FFF' }}>
                  Radar<span style={{ color: '#34D399' }}>.freelance</span>
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: '1.6' }}>
                Automação e inteligência de projetos no Workana, 99Freelas e Upwork entregues instantaneamente no Telegram.
              </p>
            </div>
            <div>
              <h4 style={{ color: '#FFF', fontSize: '0.88rem', fontWeight: '700', marginBottom: '12px' }}>Plataformas</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                <li><a href="#exemplo-alerta" style={{ color: '#94A3B8', textDecoration: 'none' }}>Workana Pro Bot</a></li>
                <li><a href="#exemplo-alerta" style={{ color: '#94A3B8', textDecoration: 'none' }}>99Freelas Monitor</a></li>
                <li><a href="#exemplo-alerta" style={{ color: '#94A3B8', textDecoration: 'none' }}>Upwork Instant Notifications</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: '#FFF', fontSize: '0.88rem', fontWeight: '700', marginBottom: '12px' }}>Navegação</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                <li><a href="#beneficios" style={{ color: '#94A3B8', textDecoration: 'none' }}>Benefícios</a></li>
                <li><a href="#como-funciona" style={{ color: '#94A3B8', textDecoration: 'none' }}>Como Funciona</a></li>
                <li><a href="#planos" style={{ color: '#94A3B8', textDecoration: 'none' }}>Planos & Preços</a></li>
                <li><a href="https://github.com/edvan-santos/radar-de-oportunidades" target="_blank" rel="noreferrer" style={{ color: '#34D399', textDecoration: 'none' }}>Repositório GitHub ↗</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: '#FFF', fontSize: '0.88rem', fontWeight: '700', marginBottom: '12px' }}>Status da API</h4>
              <div style={{ fontSize: '0.82rem', color: '#34D399', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="dot-active"></span>
                Servidor Telegram: 100% Online
              </div>
            </div>
          </div>

          <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center', fontSize: '0.82rem' }}>
            © {new Date().getFullYear()} Radar de Oportunidades Freelance. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* Modal de Ativação no Telegram */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
