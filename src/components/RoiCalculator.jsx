import React, { useState } from 'react';
import { Calculator, ArrowRight, DollarSign, Sparkles, TrendingUp } from 'lucide-react';

export default function RoiCalculator({ onOpenTrialModal }) {
  const [sector, setSector] = useState('ti');
  const [ticket, setTicket] = useState(150000);
  const [region, setRegion] = useState('nacional');

  const sectorMultipliers = {
    ti: { name: 'Tecnologia, Software & Cloud', count: 18, label: 'Licitações de TI & Softwares' },
    engenharia: { name: 'Engenharia, Obras & Manutenção', count: 24, label: 'Obras Civis & Reformas' },
    saude: { name: 'Saúde, Hospitalar & Medicamentos', count: 32, label: 'Insumos & Equipamentos Médicos' },
    consultoria: { name: 'Consultoria & Serviços B2B', count: 15, label: 'Serviços Especializados' },
    logistica: { name: 'Logística, Transportes & Frotas', count: 21, label: 'Frotas & Suprimentos' }
  };

  const estimatedOpportunities = sectorMultipliers[sector].count;
  const totalVolume = estimatedOpportunities * ticket;
  const estimatedRevenueGain = Math.round(totalVolume * 0.12); // Assuming 12% win rate with radar alerts

  return (
    <section style={{ padding: '80px 0', background: 'rgba(15, 23, 42, 0.4)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px auto' }}>
          <div className="badge-pulse" style={{ marginBottom: '16px' }}>
            <Calculator size={16} color="#00F2FE" />
            <span>Simulador de Retorno de Investimento (ROI)</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>
            Quanto sua empresa está <span className="gradient-text">Deixando na Mesa?</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.1rem' }}>
            Simule o potencial de receita adicional ao monitorar ativamente licitações e contratos do seu setor com nossa IA.
          </p>
        </div>

        {/* Interactive Box */}
        <div className="glass-card" style={{
          padding: '40px',
          maxWidth: '960px',
          margin: '0 auto',
          border: '1px solid rgba(0, 242, 254, 0.2)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
        }}>
          <div className="grid-2" style={{ gap: '40px', alignItems: 'center' }}>
            
            {/* Controls */}
            <div>
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', color: '#FFF', fontWeight: '700', marginBottom: '8px', fontSize: '0.95rem' }}>
                  1. Qual é o seu segmento de atuação?
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '10px',
                    background: 'rgba(7, 9, 14, 0.8)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#FFF',
                    fontSize: '0.95rem',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                >
                  <option value="ti">💻 Tecnologia, Software & Cloud</option>
                  <option value="engenharia">🏗️ Engenharia, Obras & Manutenção</option>
                  <option value="saude">🏥 Saúde, Hospitalar & Medicamentos</option>
                  <option value="consultoria">📊 Consultoria & Serviços B2B</option>
                  <option value="logistica">🚚 Logística, Transportes & Frotas</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <label style={{ color: '#FFF', fontWeight: '700', fontSize: '0.95rem' }}>
                    2. Ticket Médio por Contrato
                  </label>
                  <span style={{ color: '#00F2FE', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>
                    R$ {ticket.toLocaleString('pt-BR')}
                  </span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="1500000"
                  step="10000"
                  value={ticket}
                  onChange={(e) => setTicket(Number(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: '#00F2FE',
                    cursor: 'pointer'
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748B', marginTop: '4px' }}>
                  <span>R$ 20k</span>
                  <span>R$ 500k</span>
                  <span>R$ 1.5M+</span>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: '#FFF', fontWeight: '700', marginBottom: '8px', fontSize: '0.95rem' }}>
                  3. Abrangência Geográfica
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['nacional', 'sudeste', 'sul', 'nordeste'].map((r) => (
                    <button
                      key={r}
                      onClick={() => setRegion(r)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '8px',
                        border: region === r ? '1px solid #00F2FE' : '1px solid rgba(255,255,255,0.1)',
                        background: region === r ? 'rgba(0,242,254,0.15)' : 'rgba(7,9,14,0.6)',
                        color: region === r ? '#00F2FE' : '#94A3B8',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        textTransform: 'capitalize'
                      }}
                    >
                      {r === 'nacional' ? '🇧🇷 Todo o Brasil' : r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Display */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(0,242,254,0.08) 0%, rgba(139,92,246,0.08) 100%)',
              border: '1px solid rgba(0,242,254,0.3)',
              borderRadius: '16px',
              padding: '28px',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '0.8rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700' }}>
                Estimativa Mensal de Mercado
              </span>
              
              <div style={{ margin: '16px 0' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#00F2FE', fontFamily: 'var(--font-mono)' }}>
                  ~{estimatedOpportunities} Oportunidades
                </div>
                <div style={{ fontSize: '0.9rem', color: '#CBD5E1' }}>
                  Detectadas mensalmente no seu perfil
                </div>
              </div>

              <div style={{
                background: 'rgba(7, 9, 14, 0.6)',
                borderRadius: '12px',
                padding: '16px',
                margin: '20px 0',
                border: '1px solid rgba(255,255,255,0.06)'
              }}>
                <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginBottom: '4px' }}>
                  Volume Bruto de Negócios Mapeados
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#10B981', fontFamily: 'var(--font-mono)' }}>
                  R$ {totalVolume.toLocaleString('pt-BR')},00
                </div>
              </div>

              <button
                className="btn-primary"
                onClick={onOpenTrialModal}
                style={{ width: '100%', justifyContent: 'center', padding: '14px', borderRadius: '10px' }}
              >
                <span>Capturar Oportunidades Agora</span>
                <ArrowRight size={18} />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
