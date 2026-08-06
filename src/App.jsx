import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RadarSimulation from './components/RadarSimulation';
import Metrics from './components/Metrics';
import Features from './components/Features';
import RoiCalculator from './components/RoiCalculator';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import LeadModal from './components/LeadModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const handleOpenModal = (item = null) => {
    setSelectedOpportunity(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOpportunity(null);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#07090E' }}>
      <Header onOpenTrialModal={() => handleOpenModal()} />
      
      <main style={{ flex: 1 }}>
        <Hero onOpenTrialModal={() => handleOpenModal()} />
        <Metrics />
        <RadarSimulation onSelectOpportunity={(item) => handleOpenModal(item)} />
        <Features />
        <RoiCalculator onOpenTrialModal={() => handleOpenModal()} />
        <Pricing onOpenTrialModal={() => handleOpenModal()} />
        <Testimonials />
        <Faq />
      </main>

      {/* Footer */}
      <footer style={{
        background: '#04060A',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '60px 0 30px 0',
        color: '#94A3B8'
      }}>
        <div className="container">
          <div className="grid-4" style={{ marginBottom: '40px', gap: '32px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#FFF' }}>
                  📡 Radar<span style={{ color: '#00F2FE' }}>.AI</span>
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: '1.6' }}>
                Varredura de licitações, leilões e contratos para acelerar vendas B2B com Inteligência Artificial.
              </p>
            </div>
            <div>
              <h4 style={{ color: '#FFF', fontSize: '0.9rem', fontWeight: '700', marginBottom: '12px' }}>Soluções</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                <li><a href="#simulador" style={{ color: '#94A3B8', textDecoration: 'none' }}>Licitações Públicas</a></li>
                <li><a href="#simulador" style={{ color: '#94A3B8', textDecoration: 'none' }}>Leads B2B</a></li>
                <li><a href="#recursos" style={{ color: '#94A3B8', textDecoration: 'none' }}>Leitor de Editais PDF</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: '#FFF', fontSize: '0.9rem', fontWeight: '700', marginBottom: '12px' }}>Links Rápidos</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                <li><a href="#precos" style={{ color: '#94A3B8', textDecoration: 'none' }}>Planos & Preços</a></li>
                <li><a href="#faq" style={{ color: '#94A3B8', textDecoration: 'none' }}>Perguntas Frequentes</a></li>
                <li><a href="https://github.com/edvan-santos/radar-de-oportunidades" target="_blank" rel="noreferrer" style={{ color: '#00F2FE', textDecoration: 'none' }}>GitHub Repository ↗</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: '#FFF', fontSize: '0.9rem', fontWeight: '700', marginBottom: '12px' }}>Status</h4>
              <div style={{ fontSize: '0.82rem', color: '#10B981', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="dot-pulse" style={{ background: '#10B981', boxShadow: '0 0 8px #10B981' }}></span>
                Monitoramento 24/7 Ativo
              </div>
            </div>
          </div>
          <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center', fontSize: '0.82rem' }}>
            © {new Date().getFullYear()} Radar de Oportunidades SaaS. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* Conversion Modal */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        preselectedItem={selectedOpportunity}
      />
    </div>
  );
}
