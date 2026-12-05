const experiencesPt = [
  {
    id: "atlas-ej",
    title: "Desenvolvedor Web e Mobile",
    company: "Atlas Soluções em Tecnologia",
    period: "2026 - Atual",
    description:
      "Desenvolvimento de soluções web e mobile (React, Node.js, SQL, Supabase) em projetos para clientes externos.",
    details:
      "Atuação prática na construção de aplicações do zero e integração de sistemas. Atualmente, foco-me na finalização de um aplicativo completo voltado para a gestão de saúde, aplicando boas práticas de Engenharia de Software e versionamento contínuo.",
    tags: ["React", "React Native", "Node.js", "PostgreSQL", "Supabase"],
    category: "Desenvolvimento",
    links: [
      {
        type: "site Atlas",
        kind: "web",
        url: "https://www.atlasjr.com.br/",
      },
      {
        type: "Instagram",
        kind: "instagram",
        url: "https://www.instagram.com/atlastecnologia",
      },
    ],
  },
  {
    id: "microlins",
    title: "Auxiliar de Sala",
    company: "Microlins",
    period: "Set 2026 - Atual",
    description:
      "Apoio educacional em cursos de informática básica e pacote Office, com capacitação interna em análise de dados.",
    details:
      "Atuação como freelancer auxiliando na correção de tarefas e esclarecimento de dúvidas em sala de aula. A função inclui capacitação própria na instituição, proporcionando desenvolvimento prático através dos cursos completos de Excel Avançado I, Excel Avançado II e PowerBI.",
    tags: ["Educação", "Pacote Office", "Power BI", "Excel Avançado"],
    category: "Educação",
    links: [{ type: "Web", kind: "web", url: "https://microlins.com.br/" }],
  },
  {
    id: "aeds-monitor",
    title: "Monitor de AEDs I",
    company: "UNIFEI - Campus Itabira",
    period: "Set 2026 - Atual",
    description:
      "Apoio académico aos alunos de Algoritmos e Estruturas de Dados I, abordando algoritmos complexos e POO.",
    details:
      "Auxílio direto aos estudantes na compreensão e implementação de algoritmos de ordenação, filas, pilhas, listas encadeadas, árvores binárias de busca (ABB) e hashing. Atuo numa área de especialidade técnica diretamente relacionada ao tema do meu Trabalho de Conclusão de Curso (TCC).",
    tags: ["C++", "Estruturas de Dados", "POO", "Algoritmos", "Ensino"],
    category: "Educação",
  },
  {
    id: "kodland",
    title: "Instrutor de Python e Scratch",
    company: "Kodland Latin America",
    period: "Fev 2026 - Set 2026",
    description:
      "Ensino remoto de lógica de programação e desenvolvimento de jogos para crianças e adolescentes.",
    details:
      "Trabalhei como instrutor ministrando aulas de Python e Scratch para turmas iniciantes e intermediárias (6 a 16 anos). A comunicação e o alinhamento de tarefas com a equipa internacional eram feitos através do Slack corporativo da empresa, garantindo a padronização do ensino.",
    tags: [
      "Python",
      "Scratch",
      "Lógica de Programação",
      "Ensino",
      "Comunicação",
    ],
    category: "Educação",
    links: [{ type: "Web", kind: "web", url: "https://www.kodland.org/" }],
  },
  {
    id: "caat-vp",
    title: "Vice-presidente e Diretor de Marketing",
    company: "Centro Académico Alan Turing",
    period: "2023 - 2026",
    description:
      "Gestão de equipas, liderança de projetos e apoio estratégico aos setores Financeiro, Eventos e Graduação.",
    details:
      "Atuei diretamente na condução de reuniões e facilitação de processos de tomada de decisão. Como Diretor de Marketing, fui responsável por criar conteúdos visuais para o Instagram, gerir a comunicação institucional com os alunos e conduzir os processos seletivos de novos membros.",
    tags: ["Liderança", "Gestão de Pessoas", "Marketing", "Estratégia"],
    category: "Liderança",
    links: [
      {
        type: "Instagram CAAT",
        kind: "instagram",
        url: "https://www.instagram.com/ca.alanturing/",
      },
      {
        type: "Vídeo que participei",
        kind: "video",
        url: "https://www.instagram.com/p/DQUNksxDu0j/",
      },
    ],
  },
  {
    id: "pibic",
    title: "Pesquisador Científico (PIBIC)",
    company: "UNIFEI - Campus Itabira",
    period: "2023 - 2025",
    description:
      "Pesquisa financiada sobre Metodologias Ativas no Ensino de Engenharia no estado de Minas Gerais.",
    details:
      "Conduzi as etapas de análise de dados utilizando a linguagem Python e a biblioteca Pandas. Fui responsável por redigir e publicar artigos científicos, mantendo reuniões semanais de acompanhamento e apresentando os resultados obtidos em dois simpósios e um congresso académico.",
    tags: ["Python", "Pandas", "Análise de Dados", "Pesquisa Académica"],
    category: "Pesquisa",
    links: [
      {
        type: "Publicação",
        kind: "article",
        url: "https://revista.abenge.org.br/abenge/article/view/2408",
      },
    ],
  },
  {
    id: "esf-english",
    title: "Professor de Inglês Voluntário",
    company: "ONG Engenheiros Sem Fronteiras",
    period: "2021 - 2023",
    description:
      "Aulas de inglês (presenciais e online) para turmas de adultos, com adaptação de dinâmicas de ensino.",
    details:
      "Ministrei conteúdos para turmas iniciais de aproximadamente 13 alunos adultos. Fui integralmente responsável pelo controlo de presenças, elaboração e correção de provas, e participei ativamente em reuniões com os diretores da ONG para alinhar as ementas e o impacto social do projeto.",
    tags: ["Inglês", "Ensino", "Impacto Social", "Voluntariado"],
    category: "Voluntariado",
    links: [
      {
        type: "Site ESF",
        kind: "web",
        url: "https://esf.org.br/",
      },
      {
        type: "ESF Itabira",
        kind: "instagram",
        url: "https://www.instagram.com/esfitabira/",
      },
    ],
  },
  {
    id: "citinova",
    title: "Tutor de Matemática",
    company: "CITinova",
    period: "2022 - 2023",
    description:
      "Criação de banco de questões de matemática para preparação de alunos da EJA para o ENCCEJA.",
    details:
      "Participação num projeto de extensão universitária com carga horária de 12h semanais. O trabalho em equipa foi totalmente focado no desenvolvimento de material didático e apoio educacional inclusivo, voltado de forma específica para as necessidades da Educação de Jovens e Adultos (EJA).",
    tags: ["Matemática", "Educação Inclusiva", "Extensão", "Trabalho Social"],
    category: "Voluntariado",
    links: [
      {
        type: "LinkedIn",
        kind: "linkedin",
        url: "https://www.linkedin.com/in/citinova-itabira-478895245/",
      },
    ],
  },
];

const experiencesEn = [
  {
    id: "atlas-ej",
    title: "Web & Mobile Developer",
    company: "Atlas Soluções em Tecnologia",
    period: "2026 - Present",
    description:
      "Development of web and mobile solutions (React, Node.js, SQL, Supabase) in projects for external clients.",
    details:
      "Hands-on work building applications from scratch and integrating systems. Currently focused on finalizing a full healthcare management app, applying Software Engineering best practices and continuous version control.",
    tags: ["React", "React Native", "Node.js", "PostgreSQL", "Supabase"],
    category: "Development",
    links: [
      {
        type: "Atlas Website",
        kind: "web",
        url: "https://www.atlasjr.com.br/",
      },
      {
        type: "Instagram",
        kind: "instagram",
        url: "https://www.instagram.com/atlastecnologia",
      },
    ],
  },
  {
    id: "microlins",
    title: "Classroom Teaching Assistant",
    company: "Microlins",
    period: "Sep 2026 - Present",
    description:
      "Educational support in basic IT and Microsoft Office courses, with internal training in data analysis.",
    details:
      "Freelance role assisting with grading assignments and answering student questions in the classroom. The position includes internal training at the institution, providing practical development through complete courses in Advanced Excel I, Advanced Excel II, and Power BI.",
    tags: ["Education", "Microsoft Office", "Power BI", "Advanced Excel"],
    category: "Education",
    links: [{ type: "Website", kind: "web", url: "https://microlins.com.br/" }],
  },
  {
    id: "aeds-monitor",
    title: "Algorithms & Data Structures I TA",
    company: "UNIFEI - Itabira Campus",
    period: "Sep 2026 - Present",
    description:
      "Academic support for Algorithms and Data Structures I students, covering complex algorithms and OOP.",
    details:
      "Direct assistance to students in understanding and implementing sorting algorithms, queues, stacks, linked lists, binary search trees (BST), and hashing. I work in a technical specialty area directly tied to my Senior Thesis (TCC) topic.",
    tags: ["C++", "Data Structures", "OOP", "Algorithms", "Teaching"],
    category: "Education",
  },
  {
    id: "kodland",
    title: "Python & Scratch Instructor",
    company: "Kodland Latin America",
    period: "Feb 2026 - Sep 2026",
    description:
      "Remote teaching of programming logic and game development for children and teenagers.",
    details:
      "Worked as an instructor teaching Python and Scratch classes for beginner and intermediate groups (ages 6 to 16). Communication and task alignment with the international team were handled via corporate Slack, ensuring standardized teaching quality.",
    tags: [
      "Python",
      "Scratch",
      "Programming Logic",
      "Teaching",
      "Communication",
    ],
    category: "Education",
    links: [{ type: "Website", kind: "web", url: "https://www.kodland.org/" }],
  },
  {
    id: "caat-vp",
    title: "Vice President & Marketing Director",
    company: "Alan Turing Academic Center (CAAT)",
    period: "2023 - 2026",
    description:
      "Team management, project leadership, and strategic support across Finance, Events, and Undergraduate Affairs.",
    details:
      "Directly led meetings and facilitated decision-making processes. As Marketing Director, I was responsible for creating visual content for Instagram, managing institutional communication with students, and running recruitment processes for new members.",
    tags: ["Leadership", "People Management", "Marketing", "Strategy"],
    category: "Leadership",
    links: [
      {
        type: "CAAT Instagram",
        kind: "instagram",
        url: "https://www.instagram.com/ca.alanturing/",
      },
      {
        type: "Featured Video",
        kind: "video",
        url: "https://www.instagram.com/p/DQUNksxDu0j/",
      },
    ],
  },
  {
    id: "pibic",
    title: "Undergraduate Researcher (PIBIC)",
    company: "UNIFEI - Itabira Campus",
    period: "2023 - 2025",
    description:
      "Funded research on Active Learning Methodologies in Engineering Education across Minas Gerais.",
    details:
      "Conducted data analysis stages using Python and the Pandas library. I was responsible for writing and publishing scientific papers, holding weekly progress meetings, and presenting research findings at two symposia and an academic conference.",
    tags: ["Python", "Pandas", "Data Analysis", "Academic Research"],
    category: "Research",
    links: [
      {
        type: "Publication",
        kind: "article",
        url: "https://revista.abenge.org.br/abenge/article/view/2408",
      },
    ],
  },
  {
    id: "esf-english",
    title: "Volunteer English Teacher",
    company: "Engineers Without Borders NGO (ESF)",
    period: "2021 - 2023",
    description:
      "In-person and online English classes for adult cohorts, adapting teaching activities and dynamics.",
    details:
      "Taught beginner classes of roughly 13 adult learners. I was fully responsible for attendance tracking, creating and grading exams, and actively participated in meetings with the NGO directors to align syllabi and the project's social impact.",
    tags: ["English", "Teaching", "Social Impact", "Volunteering"],
    category: "Volunteering",
    links: [
      {
        type: "ESF Website",
        kind: "web",
        url: "https://esf.org.br/",
      },
      {
        type: "ESF Itabira",
        kind: "instagram",
        url: "https://www.instagram.com/esfitabira/",
      },
    ],
  },
  {
    id: "citinova",
    title: "Mathematics Tutor",
    company: "CITinova",
    period: "2022 - 2023",
    description:
      "Created a math question bank to prepare Youth and Adult Education (EJA) students for the ENCCEJA exam.",
    details:
      "Participated in a university outreach project with a 12-hour weekly workload. Teamwork focused entirely on developing educational materials and inclusive academic support tailored specifically to Youth and Adult Education (EJA) learners.",
    tags: ["Mathematics", "Inclusive Education", "Outreach", "Social Work"],
    category: "Volunteering",
    links: [
      {
        type: "LinkedIn",
        kind: "linkedin",
        url: "https://www.linkedin.com/in/citinova-itabira-478895245/",
      },
    ],
  },
];

export const experiencesByLang = {
  pt: experiencesPt,
  en: experiencesEn,
};

export const experiencesData = experiencesPt;
