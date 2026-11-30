import type { Dictionary } from "@/i18n/types";

const pt: Dictionary = {
  meta: {
    title: "Andrés Quirós Rojas | Engenharia de Computação, TEC",
    description:
      "Portfólio de Andrés Quirós Rojas, estudante de Engenharia de Computação no Instituto Tecnológico da Costa Rica. Projetos de desenvolvimento web, Machine Learning e sistemas, além de certificações.",
    keywords: ["Andrés Quirós", "engenharia de computação", "TEC", "Costa Rica", "portfólio", "Next.js", "TypeScript", "Python", "Machine Learning", "IoT"],
  },
  nav: {
    sections: {
      work: "Projetos",
      skills: "Habilidades",
      about: "Perfil",
      certifications: "Certificações",
      github: "GitHub",
      contact: "Contato",
    },
    language: "Idioma",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    home: "Início",
  },
  hero: {
    role: "Estudante de Engenharia de Computação, Instituto Tecnológico da Costa Rica (TEC)",
    summary:
      "Trabalhei com desenvolvimento de software e web, dados e Machine Learning, compiladores e sistemas embarcados, e também me interessam cloud e IA aplicada. Aqui reúno esse trabalho, minhas certificações e o código no GitHub.",
    ctaProjects: "Ver projetos",
    ctaCv: "Currículo",
    photoAlt: "Foto de Andrés Quirós Rojas",
    socialLabel: "Redes e contato",
  },
  projects: {
    title: "Projetos",
    intro: "Cada detalhe técnico desta seção vem do código dos repositórios.",
    otherTitle: "Outros projetos",
    openDemo: "Abrir demo",
    viewCode: "Código",
    cases: {
      klass: {
        name: "Klass",
        tagline: "Plataforma de gestão escolar para colégios e escolas, desenvolvida em equipe.",
        metricLabels: ["módulos de domínio com limites de importação verificados pelo ESLint", "jobs de CI: qualidade, dependências e segredos"],
        facts: [
          {
            term: "O que é",
            description:
              "Aplicação web que reúne matrícula, frequência, notas e comunicação com as famílias, com acesso por perfis. Está publicada na Vercel.",
          },
          {
            term: "Arquitetura",
            description: [
              "Monólito modular em Next.js: identidade, acadêmico, avaliação, relatórios e faturamento, cada um com camadas de domínio, aplicação e infraestrutura.",
              "Os módulos só se comunicam pelo seu contrato público; o ESLint (`no-restricted-imports`) bloqueia importações profundas.",
              "Decisões documentadas em ADRs, como o uso do PostgreSQL no Supabase como única plataforma de dados.",
            ],
          },
          {
            term: "Dados",
            description: [
              "PostgreSQL 17 com migrações versionadas (node-pg-migrate), dados iniciais e um teste de integração do esquema.",
              "Banco de dados local com Docker Compose e credenciais apenas por variáveis de ambiente.",
            ],
          },
          {
            term: "Qualidade",
            description: [
              "GitHub Actions em cada pull request: formatação, lint, typecheck, testes, build, auditoria de dependências e detecção de segredos com gitleaks.",
              "Desenvolvimento por histórias de usuário (AG-001, AG-002…) com uma branch por história.",
              "`AGENTS.md` e 7 skills com padrões de arquitetura, testes, segurança multi-tenant e i18n para trabalhar com agentes de IA.",
            ],
          },
        ],
        technologiesLabel: "Tecnologias",
      },
      vet: {
        name: "Gestão veterinária",
        tagline: "Projeto em equipe da disciplina Introdução ao Desenvolvimento Web, 2026.",
        metricLabels: [
          "perfis: assinante, veterinário, recepção, cliente e SuperAdmin",
          "endpoints de API em Next.js",
          "specs end-to-end com Playwright",
        ],
        facts: [
          {
            term: "O que é",
            description:
              "Sistema web para clínicas veterinárias com site público, painel do assinante, módulos de veterinário e recepção, portal do cliente e SuperAdmin.",
          },
          {
            term: "Funcionalidades",
            description:
              "Agenda de consultas e bloqueios de horário, atendimentos com anexos, receitas em PDF, controle de vacinas, notificações e ativação de contas por e-mail.",
          },
          {
            term: "Segurança",
            description: [
              "Regras do Firestore por perfil com custom claims, que isolam os dados de cada clínica (multi-tenant).",
              "Proxy do Next.js que verifica o cookie de sessão antes de cada página protegida e aplica Content Security Policy com nonce.",
            ],
          },
          {
            term: "Testes",
            description: "Testes unitários com Vitest junto a cada componente e testes end-to-end com Playwright em desktop e mobile.",
          },
        ],
        technologiesLabel: "Tecnologias",
        note: "O repositório é privado por ser um projeto de disciplina.",
      },
    },
    tiles: {
      monkey: {
        context: "Disciplina de Compiladores e Intérpretes, TEC",
        summary: "Compilador para a linguagem Monkey, do código-fonte até a execução.",
        highlights: [
          "Lexer e parser com ANTLR4; AST construída com o padrão Visitor.",
          "Tabelas de símbolos hierárquicas e verificação de tipos, com erros por linha e coluna.",
          "Representação intermediária executada em uma máquina virtual de pilha própria.",
          "Backend alternativo que gera CIL com `Reflection.Emit`.",
          "Interface desktop em Python e Tkinter conectada ao compilador.",
        ],
      },
      ml: {
        context: "Projeto pessoal de Machine Learning",
        summary: "Modelos de regressão que estimam a nota de matemática a partir de dados de estudantes.",
        highlights: [
          "Pipeline com `ColumnTransformer`, `StandardScaler` e `OneHotEncoder`.",
          "Regressão linear versus Random Forest com validação cruzada de 5 partições.",
          "Avaliação com R², MAE e RMSE; interpretação com SHAP.",
          "Dashboard em Streamlit e relatórios em PDF com ReportLab.",
          "Testes com unittest executados no GitHub Actions.",
        ],
      },
    },
    minor: {
      embedded: { name: "Sistemas embarcados", summary: "Radar de distância, estação meteorológica web com ESP32 e alarme sonoro." },
      fincaqr: { name: "FincaQR", summary: "Gestão de gado: animais, prenhezes, partos, vacinas e estatísticas do rebanho." },
      fittrack: { name: "FitTrack Diario", summary: "Registro de progresso físico e atividade com estatísticas em tempo real." },
      shopping: { name: "Dashboard de compras", summary: "Análise e visualização de hábitos de compra em e-commerce." },
      voice: { name: "Atas por voz", summary: "Registro de reuniões com reconhecimento de voz e relatórios." },
      timeIsMoney: { name: "Time is Money", summary: "Converte gastos em horas de trabalho de acordo com o valor-hora do usuário." },
    },
  },
  skills: {
    title: "Habilidades técnicas",
    intro: "Agrupadas por área, com o projeto em que as apliquei.",
    evidenceLabel: { project: "Aplicado em:", certification: "Comprovado por:" },
    groups: {
      web: {
        title: "Desenvolvimento web",
        description:
          "Next.js (App Router, rotas de API, proxy), React, TypeScript estrito, Tailwind CSS, Redux Toolkit, JavaScript sem frameworks.",
        evidence: ["Klass", "Gestão veterinária", "FincaQR"],
      },
      backend: {
        title: "Backend e dados",
        description:
          "APIs REST, PostgreSQL com migrações versionadas, Supabase, Firebase Auth e Firestore, regras de segurança por perfil, geração de PDF e envio de e-mails.",
        evidence: ["Klass", "Gestão veterinária", "FincaQR"],
      },
      architecture: {
        title: "Arquitetura",
        description: "Monólito modular por domínios, contratos públicos entre módulos, registros de decisões (ADR), padrão Visitor.",
        evidence: ["Klass", "MonkeyCompiler"],
      },
      testing: {
        title: "Testes e CI/CD",
        description:
          "Vitest, Playwright em desktop e mobile, unittest, GitHub Actions, auditoria de dependências, detecção de segredos com gitleaks, ESLint e Prettier.",
        evidence: ["Klass", "Gestão veterinária", "Students Performance"],
      },
      aiAgents: {
        title: "Trabalho com agentes de IA",
        description:
          "Claude Code e GitHub Copilot guiados por `AGENTS.md` e skills que definem arquitetura, testes, segurança e estilo de código.",
        evidence: ["Klass", "Gestão veterinária"],
      },
      ml: {
        title: "Machine Learning",
        description:
          "Python, Pandas, Scikit-learn (pipelines, validação cruzada, regressão), SHAP, Streamlit e Plotly. TensorFlow na certificação de Deep Learning da K-LAB.",
        evidence: ["Students Performance", "Dashboard de compras"],
      },
      compilers: {
        title: "Compiladores e linguagens",
        description: "C# e .NET 8, ANTLR4, tabelas de símbolos, verificação de tipos, máquinas virtuais de pilha, CIL. Também Java e C++.",
        evidence: ["MonkeyCompiler"],
      },
      embedded: {
        title: "Sistemas embarcados",
        description: "Arduino, ESP32 e nRF5340: sensores, telas OLED, interfaces web embarcadas e comunicação serial.",
        evidence: ["Embedded Systems Projects"],
      },
      cloud: {
        title: "Cloud e segurança",
        description: "Fundamentos de Azure, AWS e Azure Machine Learning; cibersegurança e segurança IoT em nível de certificação.",
        evidence: ["Certificações da Microsoft, AWS e LinkedIn Learning"],
      },
    },
  },
  about: {
    title: "Perfil",
    paragraphs: [
      "Sou estudante de Engenharia de Computação no Instituto Tecnológico da Costa Rica. Gosto de construir software de ponta a ponta: projetar o modelo de dados, escrever o backend e a interface, testá-lo e automatizar sua entrega. Minha formação cobriu várias áreas (aplicações web, compiladores, Machine Learning, sistemas embarcados) e me adapto ao que cada projeto precisa.",
      "Nos projetos deste semestre trabalhei com histórias de usuário, branches por funcionalidade, pull requests e integração contínua no GitHub Actions. Também aprendi a trabalhar com agentes de IA como Claude Code e GitHub Copilot, usando arquivos `AGENTS.md` e skills que definem os padrões de cada projeto.",
      "Complemento o que aprendo no curso com certificações em cloud, IA, dados e cibersegurança.",
    ],
    facts: [
      {
        label: "Formação",
        lines: [
          { text: "Engenharia de Computação", emphasis: true },
          { text: "Instituto Tecnológico da Costa Rica, de 2023 até hoje" },
        ],
      },
      { label: "Idiomas", lines: [{ text: "Espanhol nativo, inglês A2/B1" }] },
      { label: "Localização", lines: [{ text: "San Carlos, Costa Rica" }] },
      {
        label: "Voluntariado",
        lines: [{ text: "Voluntário internacional, Campeonato Mundial Universitário de Ciclismo FISU 2024" }],
      },
    ],
  },
  certifications: {
    title: "Certificações",
    intro: "Selecione uma para ver o certificado (a maioria foi emitida em espanhol).",
    showMore: "Ver as outras {count}",
    showLess: "Ver menos",
    close: "Fechar",
    items: {
      azureAiEssentials: "Microsoft Azure AI Essentials",
      aws: "Amazon Web Services para profissionais de TI",
      azureMl: "Azure: Machine Learning e IA essencial",
      medicalImaging: "Processamento de imagens médicas com Deep Learning",
      pythonData: "Python avançado para Data Scientists",
      dataAnalysis: "Fundamentos profissionais de análise de dados",
      genAi: "Produtividade com IA Generativa",
      cybersecurity: "Cibersegurança prática para profissionais de TI",
      webServices: "Fundamentos de Serviços Web",
      iotProduct: "IoT Product Security",
      iotSecuring: "Securing the IoT: Security Risks",
      wordpressRest: "WordPress: REST API",
      pythonAdvanced: "Python avançado",
      pythonAdvanced2: "Python avançado 2",
      github: "GitHub completo",
      compdes: "Participação no COMPDES 2025",
      fisu: "Voluntariado no Mundial Universitário de Ciclismo",
      softSkills: "Habilidades interpessoais e liderança",
    },
  },
  github: {
    title: "GitHub",
    intro: "Repositórios com atividade recente, carregados ao vivo.",
    profileButton: "@AnQuiro20",
    chartAlt: "Gráfico de contribuições de AnQuiro20 no GitHub",
    fallbackTitle: "Ver todos os meus repositórios",
    fallbackDescription: "Abra meu perfil no GitHub para ver o código e a atividade recente.",
    stars: "estrelas",
    loading: "Carregando repositórios",
  },
  contact: {
    title: "Vamos conversar",
    lead: "Se quiser saber mais sobre algum projeto ou falar sobre uma oportunidade de estágio, me escreva.",
    nameLabel: "Nome",
    emailLabel: "E-mail",
    messageLabel: "Mensagem",
    submit: "Enviar mensagem",
    sending: "Enviando…",
    copyEmail: "Copiar e-mail",
    copied: "E-mail copiado",
    invalid: "Verifique os campos destacados.",
    success: "Mensagem enviada. Responderei em breve.",
    error: "Não foi possível enviar. Escreva diretamente para {email}",
  },
  footer: {
    location: "San Carlos, Costa Rica",
    backToTop: "Voltar ao topo",
  },
};

export default pt;
