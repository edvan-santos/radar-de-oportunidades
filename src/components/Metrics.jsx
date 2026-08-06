import React from 'react';
import { TrendingUp, Users, Target, Zap } from 'lucide-react';

export default function Metrics() {
  const stats = [
    {
      icon: TrendingUp,
      value: 'R$ 145 Milhões+',
      label: 'Em oportunidades rastreadas por mês',
      color: '#00F2FE'
    },
    {
      icon: Users,
      value: '4.850+ Empresas',
      label: 'Fechando contratos via plataforma',
      color: '#10B981'
    },
    {
      icon: Target,
      value: '99.4% Precisão',
      label: 'De filtro nos editais e leads B2B',
      color: '#8B5CF6'
    },
    {
      icon: Zap,
      value: '< 3 Minutos',
      label: 'Tempo para notificação no WhatsApp',
      color: '#F59E0B'
    }
  ];

  return (
    <section style={{ padding: '40px 0', position: 'relative' }}>
      <div className="container">
        <div className="glass-card" style={{
          padding: '40px 32px',
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(7, 9, 14, 0.9) 100%)',
          border: '1px solid rgba(0, 242, 254, 0.15)'
        }}>
          <div className="grid-4">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div key={idx} style={{
                  textAlign: 'center',
                  padding: '16px',
                  borderRight: idx < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none'
                }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: `rgba(255, 255, 255, 0.04)`,
                    border: `1px solid ${stat.color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px auto'
                  }}>
                    <IconComponent size={24} color={stat.color} />
                  </div>
                  <h3 style={{
                    fontSize: '1.8rem',
                    fontWeight: '800',
                    color: '#FFF',
                    fontFamily: 'var(--font-sans)',
                    marginBottom: '4px'
                  }}>
                    {stat.value}
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
