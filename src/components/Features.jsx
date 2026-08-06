import React from 'react';
import { 
  Bot, 
  MessageSquare, 
  FileSearch, 
  Filter, 
  Share2, 
  Kanban,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: Bot,
      title: 'Varredura Multi-fonte 24/7',
      description: 'Varre continuamente o Portal Nacional de Contratações Públicas (PNCP), ComprasGov, 3.000+ Diários Oficiais Municipais e plataformas privadas.',
      badge: 'Fontes Oficiais & Privadas',
      color: '#00F2FE'
    },
    {
      icon: MessageSquare,
      title: 'Alertas no WhatsApp & E-mail',
      description: 'Esqueça buscas manuais diárias. Receba relatórios formatados no seu WhatsApp com o link direto da oportunidade em segundos.',
      badge: 'Tempo Real',
      color: '#10B981'
    },
    {
      icon: FileSearch,
      title: 'Leitor de Editais PDF com IA',
      description: 'Nossa inteligência lê PDFs gigantescos de editais e sintetiza os requisitos de habilitação, atestados necessários, garantias e prazos.',
      badge: 'Leitura Inteligente',
      color: '#8B5CF6'
    },
    {
      icon: Filter,
      title: 'Match IA por Perfil de CNPJ',
      description: 'Configure seus CNAEs, palavras-chave exclusivas, raio de atuação geográfica e valor mínimo de contrato para eliminar 99% do ruído.',
      badge: 'Filtro Sem Ruído',
      color: '#F59E0B'
    },
    {
      icon: Share2,
      title: 'Integração CRM & Webhooks',
      description: 'Dispare oportunidades para HubSpot, Salesforce, Pipedrive, N8N, Zapier ou seu próprio backend de vendas em 1 clique.',
      badge: 'API & Webhook',
      color: '#EC4899'
    },
    {
      icon: Kanban,
      title: 'Pipeline de Vendas Integrado',
      description: 'Acompanhe suas propostas em um painel Kanban intuitivo. Defina lembretes de prazos de impugnação, abertura de envelopes e lances.',
      badge: 'Gestão de Funil',
      color: '#3B82F6'
    }
  ];

  return (
    <section id="recursos" style={{ padding: '90px 0', position: 'relative' }}>
      <div className="container">
        
        {/* Section Title */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 60px auto' }}>
          <div className="badge-pulse" style={{ marginBottom: '16px' }}>
            <span>Tecnologia de Ponta</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
            Tudo o que você precisa para <span className="gradient-text">Dominar o Seu Mercado</span>
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.1rem' }}>
            Uma suíte completa de ferramentas que substitui dezenas de horas de pesquisas manuais por automação inteligente de negócios.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid-3">
          {featureList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="glass-card"
                style={{
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px'
                  }}>
                    <div style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '14px',
                      background: `${item.color}15`,
                      border: `1px solid ${item.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Icon size={26} color={item.color} />
                    </div>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      color: item.color,
                      background: `${item.color}12`,
                      padding: '4px 10px',
                      borderRadius: '6px',
                      border: `1px solid ${item.color}30`
                    }}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#FFF', marginBottom: '12px' }}>
                    {item.title}
                  </h3>

                  <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {item.description}
                  </p>
                </div>

                <div style={{
                  marginTop: '24px',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: item.color,
                  fontWeight: '600',
                  fontSize: '0.85rem'
                }}>
                  <span>Saber mais</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
