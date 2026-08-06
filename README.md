# 📡 Radar de Oportunidades | SaaS Landing Page

Uma Landing Page moderna, ultra-responsiva e interativa desenvolvida para a plataforma SaaS **Radar de Oportunidades** - uma solução de inteligência artificial para varredura em tempo real de licitações públicas, leilões judiciais, contratos governamentais e leads B2B qualificados.

![Radar de Oportunidades](https://img.shields.io/badge/Status-Ativo_24%2F7-00F2FE?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite)
![GitHub Repo](https://img.shields.io/badge/GitHub-edvan--santos%2Fradar--de--oportunidades-181717?style=for-the-badge&logo=github)

---

## ✨ Funcionalidades da Landing Page

- 📡 **Simulador de Radar ao Vivo**: Animação de varredura radar em tempo real com blips clicáveis e feed de oportunidades filtráveis (Licitações Públicas, Leads B2B, Contratos Diretos, Leilões/Imóveis).
- 🧠 **Calculadora Interativa de ROI**: Permite ao usuário selecionar seu segmento (TI, Engenharia, Saúde, Consultoria, Logística) e ticket médio para calcular a estimativa de novas receitas.
- ⚡ **Tabela de Preços Dinâmica**: Planos Starter (Bronze), Pro (Prata - Destaque) e Enterprise (Ouro) com comutador mensal e anual com desconto de 20%.
- 📄 **Leitor de Editais em PDF com IA**: Apresentação visual da inteligência que resume editais de centenas de páginas em segundos.
- 🎯 **Modal de Captura & Onboarding**: Formulário de solicitação de 7 dias de teste grátis com efeito comemorativo de confete ao enviar.
- 💬 **Perguntas Frequentes (FAQ)**: Sanfona interativa com suporte a atalhos de navegação.
- 💎 **Design System Pro**: Estética Dark Mode com glassmorphism, gradientes vibrantes em cyan/emerald e animações em alta frequência.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js**: v18+ (testado em v24.12)
- **npm**: v10+

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/edvan-santos/radar-de-oportunidades.git

# 2. Acesse o diretório do projeto
cd "Radar de Oportunidades"

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra o navegador no endereço indicado (geralmente `http://localhost:5173`).

---

## 🛠️ Build para Produção

Para gerar os arquivos estáticos otimizados para produção:

```bash
npm run build
```

Os arquivos prontos para deploy estarão no diretório `/dist`.

---

## 📁 Estrutura de Arquivos

```text
Radar de Oportunidades/
├── public/                 # Favicon e ativos estáticos
├── src/
│   ├── components/         # Componentes React modularizados
│   │   ├── Header.jsx          # Navegação superior e indicador de status
│   │   ├── Hero.jsx            # Seção principal com CTAs e badges
│   │   ├── RadarSimulation.jsx # Radar animado + Feed em tempo real
│   │   ├── Metrics.jsx         # Contadores de prova social
│   │   ├── Features.jsx        # Grid de funcionalidades da plataforma
│   │   ├── RoiCalculator.jsx   # Calculadora interativa de retorno
│   │   ├── Pricing.jsx         # Tabela de planos e toggle mensal/anual
│   │   ├── Testimonials.jsx    # Depoimentos de clientes reais
│   │   ├── Faq.jsx             # Perguntas e respostas sanfonadas
│   │   └── LeadModal.jsx       # Modal de teste grátis de 7 dias
│   ├── index.css           # Design System, variáveis CSS, radar sweep & glassmorphism
│   ├── App.jsx             # Componente raiz da aplicação
│   └── main.jsx            # Ponto de entrada React
├── index.html              # HTML com fontes Google e tags de SEO
├── package.json
└── README.md
```

---

## 🔗 Repositório Remoto

- **GitHub Repository**: [https://github.com/edvan-santos/radar-de-oportunidades](https://github.com/edvan-santos/radar-de-oportunidades)

---

## 📄 Licença

Este projeto foi desenvolvido sob a licença MIT.
