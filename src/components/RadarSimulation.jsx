import React, { useState, useEffect } from 'react';
import { 
  Radar, 
  Search, 
  Building2, 
  Briefcase, 
  FileText, 
  Building, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle, 
  ArrowUpRight, 
  SlidersHorizontal,
  BellRing,
  Filter
} from 'lucide-react';

const INITIAL_OPPORTUNITIES = [
  {
    id: 'op-1',
    title: 'Pregão Eletrônico nº 104/2026 - Fornecimento de Software & Cloud',
    category: 'licitacoes',
    categoryLabel: 'Licitação Pública',
    source: 'Diário Oficial da União',
    location: 'Brasília, DF',
    value: 'R$ 1.850.000,00',
    score: 99,
    time: 'Há 1 minuto',
    urgent: true,
    details: 'Contratação de soluções em computação em nuvem, migração de banco de dados e suporte técnico especializado com vigência de 24 meses.',
    x: 42, y: 35,
    type: 'emergency'
  },
  {
    id: 'op-2',
    title: 'Expansão de Frota e Logística - Rede de Varejo Nacional',
    category: 'b2b',
    categoryLabel: 'Lead B2B Qualificado',
    source: 'Inteligência LinkedIn & CNPJ',
    location: 'São Paulo, SP',
    value: 'R$ 420.000,00',
    score: 96,
    time: 'Há 3 minutos',
    urgent: false,
    details: 'Empresa do setor alimentício recebeu aporte de R$ 15M e busca novos fornecedores de sistemas de gestão ERP e logística inteligente.',
    x: 68, y: 55,
    type: 'b2b'
  },
  {
    id: 'op-3',
    title: 'Licitação Municipal: Reforma e Modernização Elétrica',
    category: 'licitacoes',
    categoryLabel: 'Licitação Pública',
    source: 'Portal ComprasGov',
    location: 'Curitiba, PR',
    value: 'R$ 680.000,00',
    score: 94,
    time: 'Há 6 minutos',
    urgent: true,
    details: 'Substituição de rede elétrica de baixa e média tensão para 14 prédios públicos municipais.',
    x: 28, y: 70,
    type: 'emergency'
  },
  {
    id: 'op-4',
    title: 'Contratação Direta de Consultoria de Segurança Cibernética',
    category: 'comercial',
    categoryLabel: 'Oportunidade Comercial',
    source: 'Diário Oficial do Estado',
    location: 'Belo Horizonte, MG',
    value: 'R$ 310.000,00',
    score: 92,
    time: 'Há 12 minutos',
    urgent: false,
    details: 'Serviço especializado de Pentest, auditoria ISO 27001 e implementação de SOC para estatal.',
    x: 75, y: 28,
    type: 'b2b'
  },
  {
    id: 'op-5',
    title: 'Leilão Judicial: Imóvel Comercial em ZPE Industrial',
    category: 'leiloes',
    categoryLabel: 'Leilão / Imóveis',
    source: 'Tribunal de Justiça (TJ-SP)',
    location: 'Campinas, SP',
    value: 'R$ 2.400.000,00 (50% desc.)',
    score: 98,
    time: 'Há 15 minutos',
    urgent: false,
    details: 'Galpão industrial com 3.500m² em zona de incentivo fiscal, livre de ônus para arrematação imediata.',
    x: 55, y: 78,
    type: 'b2b'
  }
];

export default function RadarSimulation({ onSelectOpportunity }) {
  const [opportunities, setOpportunities] = useState(INITIAL_OPPORTUNITIES);
  const [selectedFilter, setSelectedFilter] = useState('todas');
  const [activeItem, setActiveItem] = useState(INITIAL_OPPORTUNITIES[0]);
  const [livePulse, setLivePulse] = useState(false);

  // Simulated incoming real-time blip
  useEffect(() => {
    const interval = setInterval(() => {
      setLivePulse(true);
      setTimeout(() => setLivePulse(false), 1500);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const filteredOpportunities = opportunities.filter(item => {
    if (selectedFilter === 'todas') return true;
    return item.category === selectedFilter;
  });

  return (
    <section id="simulador" style={{ padding: '80px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Header Section */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px auto' }}>
          <div className="badge-pulse" style={{ marginBottom: '16px' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#00F2FE' }}></span>
            <span>Simulador de Varredura em Tempo Real</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: 1.2, marginBottom: '16px' }}>
            Veja o <span className="gradient-text">Radar de Oportunidades</span> em Ação
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.1rem' }}>
            Nossa Inteligência Artificial varre milhares de diários oficiais, portais de compras e registros corporativos por segundo para encontrar contratos perfeitos para o seu perfil.
          </p>
        </div>

        {/* Filter Controls */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '32px'
        }}>
          {[
            { id: 'todas', label: 'Todas as Oportunidades' },
            { id: 'licitacoes', label: '🏛️ Licitações Públicas' },
            { id: 'b2b', label: '💼 Leads B2B' },
            { id: 'comercial', label: '⚡ Diretas & Encartes' },
            { id: 'leiloes', label: '🏢 Leilões & Oportunidades' },
          ].map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              style={{
                padding: '10px 20px',
                borderRadius: '999px',
                border: selectedFilter === filter.id ? '1px solid #00F2FE' : '1px solid rgba(255,255,255,0.1)',
                background: selectedFilter === filter.id ? 'rgba(0, 242, 254, 0.12)' : 'rgba(15, 23, 42, 0.6)',
                color: selectedFilter === filter.id ? '#00F2FE' : '#94A3B8',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: selectedFilter === filter.id ? '0 0 15px rgba(0,242,254,0.2)' : 'none'
              }}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Interactive Layout Grid: Radar Map + Live Feed Table */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr',
          gap: '32px',
          alignItems: 'start'
        }} className="grid-2">

          {/* Left Side: Animated Radar Screen */}
          <div className="glass-card" style={{ padding: '32px', textAlign: 'center', position: 'relative' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Radar size={20} color="#00F2FE" />
                <span style={{ fontWeight: '700', fontSize: '0.95rem', color: '#FFF' }}>
                  Varredura de Satélite / Web Scanner
                </span>
              </div>
              <div style={{
                fontSize: '0.75rem',
                fontFamily: 'var(--font-mono)',
                color: '#10B981',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                <span className="dot-pulse" style={{ background: '#10B981', boxShadow: '0 0 8px #10B981' }}></span>
                ONLINE (LATÊNCIA 12ms)
              </div>
            </div>

            {/* Radar Viewport */}
            <div className="radar-container">
              <div className="radar-circle radar-circle-1"></div>
              <div className="radar-circle radar-circle-2"></div>
              <div className="radar-circle radar-circle-3"></div>
              <div className="radar-crosshair-h"></div>
              <div className="radar-crosshair-v"></div>
              
              {/* Spinning Scanner Sweep */}
              <div className="radar-sweep"></div>

              {/* Dynamic Target Blips */}
              {filteredOpportunities.map(op => (
                <div
                  key={op.id}
                  className={`radar-blip ${op.type} ${activeItem?.id === op.id ? 'active' : ''}`}
                  style={{
                    left: `${op.x}%`,
                    top: `${op.y}%`,
                    border: activeItem?.id === op.id ? '2px solid #FFF' : 'none',
                    transform: activeItem?.id === op.id ? 'translate(-50%, -50%) scale(1.6)' : 'translate(-50%, -50%)'
                  }}
                  onClick={() => setActiveItem(op)}
                  title={`${op.title} - ${op.value}`}
                />
              ))}
            </div>

            {/* Selected Blip Mini Card Preview */}
            {activeItem && (
              <div style={{
                marginTop: '24px',
                padding: '16px',
                borderRadius: '12px',
                background: 'rgba(7, 9, 14, 0.9)',
                border: '1px solid rgba(0, 242, 254, 0.3)',
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.75rem', color: '#00F2FE', fontWeight: '700', textTransform: 'uppercase' }}>
                    {activeItem.categoryLabel}
                  </span>
                  <span style={{
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    color: '#10B981',
                    background: 'rgba(16, 185, 129, 0.15)',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontWeight: '700'
                  }}>
                    {activeItem.score}% Match IA
                  </span>
                </div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#FFF', marginBottom: '6px' }}>
                  {activeItem.title}
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#94A3B8' }}>
                  <span>📍 {activeItem.location}</span>
                  <span style={{ color: '#FFF', fontWeight: '700' }}>💰 {activeItem.value}</span>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Live Stream Feed */}
          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
              paddingBottom: '16px',
              borderBottom: '1px solid rgba(255,255,255,0.08)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BellRing size={20} color="#00F2FE" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#FFF' }}>
                  Feed de Oportunidades em Tempo Real
                </h3>
              </div>
              <span style={{
                fontSize: '0.75rem',
                color: '#94A3B8',
                background: 'rgba(255,255,255,0.05)',
                padding: '4px 10px',
                borderRadius: '20px'
              }}>
                {filteredOpportunities.length} Encontradas
              </span>
            </div>

            {/* List items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {filteredOpportunities.map(item => {
                const isSelected = activeItem?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveItem(item)}
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      background: isSelected ? 'rgba(0, 242, 254, 0.08)' : 'rgba(15, 23, 42, 0.5)',
                      border: isSelected ? '1px solid rgba(0, 242, 254, 0.4)' : '1px solid rgba(255, 255, 255, 0.05)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      position: 'relative'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <span style={{
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        color: item.category === 'licitacoes' ? '#00F2FE' : item.category === 'b2b' ? '#8B5CF6' : '#10B981',
                        background: 'rgba(255,255,255,0.04)',
                        padding: '3px 10px',
                        borderRadius: '6px'
                      }}>
                        {item.categoryLabel}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.75rem', color: '#64748B' }}>{item.time}</span>
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.8rem',
                          fontWeight: '700',
                          color: '#10B981',
                          background: 'rgba(16, 185, 129, 0.1)',
                          padding: '2px 8px',
                          borderRadius: '4px'
                        }}>
                          {item.score}% Match
                        </span>
                      </div>
                    </div>

                    <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: '#F8FAFC', marginBottom: '8px', lineHeight: 1.3 }}>
                      {item.title}
                    </h4>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                      <span style={{ color: '#94A3B8' }}>🏛️ {item.source} • {item.location}</span>
                      <span style={{ color: '#00F2FE', fontWeight: '700' }}>{item.value}</span>
                    </div>

                    {isSelected && (
                      <div style={{
                        marginTop: '12px',
                        paddingTop: '12px',
                        borderTop: '1px dashed rgba(255,255,255,0.1)',
                        color: '#CBD5E1',
                        fontSize: '0.85rem'
                      }}>
                        <p style={{ marginBottom: '12px', lineHeight: '1.4' }}>{item.details}</p>
                        <button
                          className="btn-primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectOpportunity(item);
                          }}
                          style={{ width: '100%', justifyContent: 'center', padding: '8px 16px', fontSize: '0.85rem' }}
                        >
                          <span>Rastrear & Baixar Edital Completo</span>
                          <ArrowUpRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
