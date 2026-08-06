import React from 'react';
import { Star, Quote, Building2, CheckCircle } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Carlos Eduardo Santos',
      role: 'Diretor de Vendas Governamentais',
      company: 'TechInfra Soluções',
      avatar: '👨‍💼',
      comment: 'No primeiro mês com o Radar de Oportunidades, identificamos uma licitação de TI de R$ 1.2M que nenhum portal concorrente havia catalogado a tempo. Vencemos o certame!',
      rating: 5,
      result: 'R$ 3.8M em contratos em 2025'
    },
    {
      name: 'Mariana Alencar',
      role: 'CEO & Founder',
      company: 'Alencar Engenharia & Obras',
      avatar: '👩‍💼',
      comment: 'A leitura de editais em PDF via IA economizou cerca de 20 horas por semana da minha equipe jurídica. Agora só lemos os resumos prontos com os atestados exigidos.',
      rating: 5,
      result: 'Economia de 80h/mês de equipe'
    },
    {
      name: 'Roberto Vianna',
      role: 'Gerente Comercial B2B',
      company: 'Nativa Logística',
      avatar: '🧑‍💻',
      comment: 'Os alertas no WhatsApp são instantâneos. Enquanto a concorrência descobre o edital 3 dias depois, nossa proposta já está montada e pronta no sistema.',
      rating: 5,
      result: '+45% na taxa de conversão'
    }
  ];

  return (
    <section style={{ padding: '80px 0', background: 'rgba(7, 9, 14, 0.6)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 56px auto' }}>
          <div className="badge-pulse" style={{ marginBottom: '16px' }}>
            <span>Casos de Sucesso</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px' }}>
            Quem usa o <span className="gradient-text">Radar de Oportunidades</span> recomenda
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.1rem' }}>
            Veja como empresas de tecnologia, engenharia e serviços estão acelerando suas vendas B2B e governamentais.
          </p>
        </div>

        <div className="grid-3">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                {/* Rating & Quote Icon */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                    ))}
                  </div>
                  <Quote size={24} color="rgba(0, 242, 254, 0.3)" />
                </div>

                <p style={{ color: '#CBD5E1', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '24px', fontStyle: 'italic' }}>
                  "{rev.comment}"
                </p>
              </div>

              <div>
                <div style={{
                  padding: '10px 14px',
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  borderRadius: '8px',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.82rem',
                  color: '#10B981',
                  fontWeight: '700'
                }}>
                  <CheckCircle size={14} />
                  <span>Resultado: {rev.result}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.4rem'
                  }}>
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#FFF' }}>{rev.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: '#94A3B8', display: 'block' }}>{rev.role} • {rev.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
