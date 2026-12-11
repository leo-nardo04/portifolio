import telaPrometheus from "../assets/telaPrometheus.png";
import bdPrometheus from "../assets/bdPrometheus.png";
import biDashboard from "../assets/biDashboard.png";
import planilhaGrade from "../assets/planilhaGrade.png";
import orangeCanva from "../assets/orangeCanva.png";
import orangeConfusionMatrix from "../assets/orangeConfusionMatrix.png";
import iniciacaoCientifica from "../assets/iniciacaoCientifica.png";
import resumoExpandidoPdf from "../assets/resumoExpandido.pdf";

const projectsPt = [
  {
    id: "prometheus",
    order: "01",
    featured: true,
    category: "Web & Back-end",
    title: "Prometheus — Library Management System",
    subtitle: "Processo Seletivo • Atlas Soluções em Tecnologia",
    role: "Meu papel: Back-end, API REST & Banco de Dados Relacional",
    summary:
      "Sistema web funcional de gestão de biblioteca desenvolvido no processo seletivo da empresa júnior Atlas. Usuários podem criar conta, consultar o acervo e realizar empréstimos e devoluções em tempo real — enquanto a equipe desenvolveu o front-end, fui responsável por todo o back-end, a API e a modelagem do banco de dados relacional.",
    details:
      "O sistema controla autenticação de usuários, disponibilidade do acervo e histórico de movimentações. No banco de dados relacional (PostgreSQL / Supabase), estruturei as tabelas de livros e usuários/clientes com chaves estrangeiras, status de empréstimo, datas de retirada e integração via API para suportar todas as operações da interface.",
    highlights: [
      "Desenvolvimento completo do back-end e endpoints da API de autenticação, catálogo e empréstimos.",
      "Modelagem relacional com tabelas de livros (public.livro) e usuários (public.usuario) conectadas por chave estrangeira.",
      "Trabalho colaborativo dividindo responsabilidades entre interface (equipe) e camada de servidor/dados (minha autoria).",
    ],
    tags: ["Node.js", "API REST", "PostgreSQL", "Supabase", "SQL", "Vercel"],
    media: [
      {
        src: telaPrometheus,
        label: "Interface do Sistema",
        caption:
          "Painel principal com contagem de livros, disponibilidade e fluxo de empréstimo/devolução.",
        isLight: false,
      },
      {
        src: bdPrometheus,
        label: "Banco de Dados",
        caption:
          "Estrutura relacional no Supabase com tabela de livros, status, timestamps e relação com usuários.",
        isLight: false,
      },
    ],
    links: [
      {
        label: "Acessar Sistema",
        kind: "web",
        url: "https://gestao-emprestimo-livros.vercel.app/",
      },
    ],
  },
  {
    id: "dashboards-bi",
    order: "02",
    featured: false,
    category: "Business Intelligence",
    title: "Dashboards BI",
    subtitle: "Amostra Analítica • Power BI",
    summary:
      "Demonstrações de dashboards analíticos desenvolvidos para análise exploratória e tomada de decisão, como o painel de vendas globais no Power BI com filtros por ano, segmento e país, KPIs de faturamento e mapas geográficos.",
    details:
      "Este espaço apresenta uma amostra inicial dos painéis analíticos que venho construindo com foco em modelagem de dados, métricas e storytelling visual. A galeria está estruturada para crescer continuamente conforme novos dashboards e visões forem publicados.",
    futureNote:
      "Amostra em evolução: novos prints e dashboards serão adicionados futuramente.",
    highlights: [
      "Visualização integrada de vendas globais (12,64 Mi), distribuição por categoria e média de desconto por subcategoria.",
      "Segmentação interativa por período, segmento de cliente e país com mapa geográfico.",
    ],
    tags: ["Power BI", "Visualização de Dados", "KPIs", "Analytics"],
    media: [
      {
        src: biDashboard,
        label: "Vendas Globais (Power BI)",
        caption:
          "Amostra de dashboard analítico de vendas globais com filtros dinâmicos, mapa e métricas por categoria.",
        isLight: true,
      },
    ],
    links: [],
  },
  {
    id: "planilha-academica",
    order: "03",
    featured: false,
    category: "Excel & Organização",
    title: "Domínio de Planilhas — Controle Acadêmico",
    subtitle: "Planejamento de Integralização Curricular",
    summary:
      "Planilha estruturada para acompanhamento completo das disciplinas da graduação (organizada por carga horária, período, matéria e situação), utilizando fórmulas automatizadas para calcular horas pendentes e o percentual exato de conclusão do curso.",
    details:
      "Construída para dar previsibilidade à reta final da graduação em Engenharia de Computação, a planilha consolida disciplinas obrigatórias, optativas, complementares e de extensão, atualizando automaticamente os indicadores de carga horária integralizada (82%) e pendente.",
    highlights: [
      "Cálculo automático de horas concluídas vs. pendentes por categoria curricular (Obrigatória, Optativa, Complementar e Extensão).",
      "Formatação condicional e organização tabular por período e situação de cada disciplina.",
    ],
    tags: ["Excel", "Fórmulas", "Controle Acadêmico", "Análise Tabular"],
    media: [
      {
        src: planilhaGrade,
        label: "Grade Curricular",
        caption:
          "Planilha com controle por carga horária, período, situação e indicador automático de 82% de integralização.",
        isLight: true,
      },
    ],
    links: [],
  },
  {
    id: "rede-neural-orange",
    order: "04",
    featured: false,
    category: "IA & Machine Learning",
    title: "Classificação com Rede Neural (Orange Data Mining)",
    subtitle: "Disciplina de Inteligência Artificial",
    summary:
      "Pipeline visual construído no Orange Data Mining para pré-processamento, amostragem e treinamento de Rede Neural sobre base censitária de renda (50000+. / - 50000.), avaliado por matriz de confusão e curva ROC.",
    details:
      "O fluxo realiza carregamento da base, inspeção, pré-processamento e divisão entre treino e teste (Data Sampler → Test and Score). Na matriz de confusão (139.667 instâncias), o modelo alcançou alto índice de acerto para a classe majoritária abaixo de 50 mil (128.847 acertos em 131.014 casos) e menor precisão na faixa acima de 50 mil (3.634 acertos em 8.653 casos), evidenciando o impacto do desbalanceamento de classes.",
    highlights: [
      "Pipeline completo: File → Preprocess → Data Sampler → Neural Network → Test and Score → Confusion Matrix & ROC.",
      "Avaliação crítica do comportamento do modelo diante de classes desbalanceadas (faixa - 50000. vs. 50000+.).",
    ],
    tags: [
      "Orange Data Mining",
      "Redes Neurais",
      "Classificação",
      "Matriz de Confusão",
    ],
    media: [
      {
        src: orangeCanva,
        label: "Fluxo no Orange",
        caption:
          "Workflow visual completo da etapa de leitura, pré-processamento, treino da Rede Neural e avaliação.",
        isLight: true,
      },
      {
        src: orangeConfusionMatrix,
        label: "Matriz de Confusão",
        caption:
          "Desempenho nas faixas - 50000. (128.847 acertos) e 50000+. (3.634 acertos) sobre 139.667 instâncias.",
        isLight: true,
      },
    ],
    links: [],
  },
  {
    id: "visualizacao-ic",
    order: "05",
    featured: false,
    category: "Pesquisa & Dados",
    title: "Visualização de Dados na Iniciação Científica",
    subtitle: "Pesquisa PIBIC • EMAAs no Ensino de Engenharia (COBENGE)",
    summary:
      "Visualização georreferenciada da distribuição por estados brasileiros de artigos sobre Estratégias e Metodologias de Aprendizagem Ativa (EMAAs) no COBENGE (2021–2024), desenvolvida durante pesquisa de Iniciação Científica.",
    details:
      "A análise quantitativa dos anais do COBENGE mapeou a produção científica por estado brasileiro e identificou forte concentração nas regiões Sudeste e Sul (com destaque para São Paulo com 56 artigos e Minas Gerais com 29), além da frequência de termos específicos como aprendizagem baseada em projetos e problemas. O resumo expandido completo está disponível em PDF.",
    highlights: [
      "Mapeamento estadual da produção científica sobre aprendizagem ativa no ensino de engenharia (2021–2024).",
      "Extração, contagem de termos e síntese visual para publicação e apresentação em congresso (COBENGE).",
    ],
    tags: ["Python", "Pandas", "Visualização de Dados", "Iniciação Científica"],
    media: [
      {
        src: iniciacaoCientifica,
        label: "Mapa de Distribuição (COBENGE)",
        caption:
          "Figura do resumo expandido ilustrando a quantidade de artigos por estado brasileiro com referência a EMAAs.",
        isLight: true,
      },
    ],
    links: [
      {
        label: "Abrir Resumo Expandido (PDF)",
        kind: "pdf",
        url: resumoExpandidoPdf,
      },
    ],
  },
];

const projectsEn = [
  {
    id: "prometheus",
    order: "01",
    featured: true,
    category: "Web & Back-end",
    title: "Prometheus — Library Management System",
    subtitle: "Selection Process • Atlas Soluções em Tecnologia",
    role: "My role: Back-end, REST API & Relational Database",
    summary:
      "Functional web library management system built during the Atlas junior enterprise selection process. Users can create accounts, browse the catalog, and borrow/return books in real time — while teammates handled the front-end, I built the entire back-end, API, and relational database.",
    details:
      "The platform manages user accounts, book availability, and loan history. In the relational database (PostgreSQL / Supabase), I modeled the books and users/clients tables with foreign keys, loan status, timestamps, and API integration to support every front-end workflow.",
    highlights: [
      "Full back-end and API endpoint development for authentication, book catalog, and loan/return flows.",
      "Relational schema design linking books (public.livro) and users (public.usuario) via foreign keys.",
      "Collaborative team workflow splitting front-end UI (team) and server/database architecture (my ownership).",
    ],
    tags: ["Node.js", "REST API", "PostgreSQL", "Supabase", "SQL", "Vercel"],
    media: [
      {
        src: telaPrometheus,
        label: "System Interface",
        caption:
          "Main dashboard displaying total books, availability status, and real-time borrow/return controls.",
        isLight: false,
      },
      {
        src: bdPrometheus,
        label: "Relational Database",
        caption:
          "Supabase PostgreSQL schema with books table, loan status, timestamps, and user foreign keys.",
        isLight: false,
      },
    ],
    links: [
      {
        label: "Open Live App",
        kind: "web",
        url: "https://gestao-emprestimo-livros.vercel.app/",
      },
    ],
  },
  {
    id: "dashboards-bi",
    order: "02",
    featured: false,
    category: "Business Intelligence",
    title: "BI Dashboards",
    subtitle: "Analytics Showcase • Power BI",
    summary:
      "Demonstrations of analytical dashboards built for exploratory analysis and decision-making, featuring a global sales Power BI report with year, segment, and country filters, revenue KPIs, and geographic maps.",
    details:
      "This item presents an initial sample of analytical dashboards I have been developing with a focus on data modeling, KPIs, and visual storytelling. The gallery is structured to expand continuously as new dashboards and screenshots are added.",
    futureNote:
      "Growing showcase: new dashboard screenshots will be added in future updates.",
    highlights: [
      "Integrated view of global sales (12.64M), category breakdown, and average discount per subcategory.",
      "Interactive filtering by timeframe, customer segment, and country with geographic mapping.",
    ],
    tags: ["Power BI", "Data Visualization", "KPIs", "Analytics"],
    media: [
      {
        src: biDashboard,
        label: "Global Sales (Power BI)",
        caption:
          "Sample global sales analytical dashboard with dynamic filters, map visual, and category metrics.",
        isLight: true,
      },
    ],
    links: [],
  },
  {
    id: "planilha-academica",
    order: "03",
    featured: false,
    category: "Excel & Organization",
    title: "Spreadsheet Mastery — Academic Tracker",
    subtitle: "Degree Completion & Curriculum Control",
    summary:
      "Structured spreadsheet built to track university coursework (organized by credit hours, term, subject, and status), featuring automated formulas to compute remaining hours and the exact course completion percentage.",
    details:
      "Created to keep full visibility over the final stretch of my Computer Engineering degree, the spreadsheet consolidates mandatory, elective, complementary, and outreach hours, automatically calculating completion rate (82%) and remaining workload.",
    highlights: [
      "Automated formulas comparing completed vs. pending hours across curriculum categories.",
      "Conditional formatting and structured tracking by academic term and completion status.",
    ],
    tags: ["Excel", "Formulas", "Academic Tracking", "Spreadsheet Modeling"],
    media: [
      {
        src: planilhaGrade,
        label: "Curriculum Tracker",
        caption:
          "Spreadsheet tracking course hours, term, status, and automated 82% degree completion metric.",
        isLight: true,
      },
    ],
    links: [],
  },
  {
    id: "rede-neural-orange",
    order: "04",
    featured: false,
    category: "AI & Machine Learning",
    title: "Neural Network Classification (Orange Data Mining)",
    subtitle: "Artificial Intelligence Coursework",
    summary:
      "Visual machine learning pipeline built in Orange Data Mining for preprocessing, sampling, and training a Neural Network on census income data (50000+. / - 50000.), evaluated via confusion matrix and ROC analysis.",
    details:
      "The workflow covers data loading, inspection, preprocessing, and train/test splitting (Data Sampler → Test and Score). In the confusion matrix (139,667 instances), the model achieved strong accuracy for the under-50k class (128,847 correct out of 131,014) and lower recall for the 50k+ class (3,634 out of 8,653), highlighting class imbalance effects.",
    highlights: [
      "End-to-end visual pipeline: File → Preprocess → Data Sampler → Neural Network → Test and Score → Confusion Matrix & ROC.",
      "Critical evaluation of classification behavior under imbalanced classes (- 50000. vs. 50000+.).",
    ],
    tags: [
      "Orange Data Mining",
      "Neural Networks",
      "Classification",
      "Confusion Matrix",
    ],
    media: [
      {
        src: orangeCanva,
        label: "Orange Workflow",
        caption:
          "Complete visual pipeline from data ingestion and preprocessing to Neural Network training and evaluation.",
        isLight: true,
      },
      {
        src: orangeConfusionMatrix,
        label: "Confusion Matrix",
        caption:
          "Model performance across - 50000. (128,847 correct) and 50000+. (3,634 correct) over 139,667 instances.",
        isLight: true,
      },
    ],
    links: [],
  },
  {
    id: "visualizacao-ic",
    order: "05",
    featured: false,
    category: "Research & Data",
    title: "Data Visualization in Scientific Research",
    subtitle: "PIBIC Research • Active Learning in Engineering (COBENGE)",
    summary:
      "Geographic data visualization mapping Brazilian states with publications referencing Active Learning Strategies (EMAAs) at COBENGE (2021–2024), produced during Undergraduate Scientific Research (PIBIC).",
    details:
      "Quantitative analysis of COBENGE proceedings mapped research output across Brazilian states, revealing strong concentration in the Southeast and South regions (led by São Paulo with 56 papers and Minas Gerais with 29), alongside keyword frequency analysis. The full extended abstract is available as a PDF.",
    highlights: [
      "State-by-state mapping of active learning publications in engineering education (2021–2024).",
      "Text/term analysis and visual synthesis prepared for academic publication and conference presentation.",
    ],
    tags: ["Python", "Pandas", "Data Visualization", "Scientific Research"],
    media: [
      {
        src: iniciacaoCientifica,
        label: "Distribution Map (COBENGE)",
        caption:
          "Figure from the extended abstract showing paper distribution across Brazilian states referencing EMAAs.",
        isLight: true,
      },
    ],
    links: [
      {
        label: "Open Extended Abstract (PDF)",
        kind: "pdf",
        url: resumoExpandidoPdf,
      },
    ],
  },
];

export const projectsByLang = {
  pt: projectsPt,
  en: projectsEn,
};
