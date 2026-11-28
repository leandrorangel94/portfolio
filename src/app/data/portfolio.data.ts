// Todos os dados do portfólio ficam aqui — edite este arquivo para atualizar o site.
// Fonte: perfil do LinkedIn.

import type { Project, Service, SkillGroup, SocialLink, TimelineItem } from './models';

export const PROFILE = {
  name: 'Leandro Rangel',
  firstName: 'Leandro',
  initials: 'LR',
  role: 'Desenvolvedor Fullstack',
  headline: 'C# | .NET | Angular | PostgreSQL | Docker | RabbitMQ | DDD | CQRS',
  location: 'Divinópolis, Minas Gerais — Brasil',
  email: 'leandrorangel94.lr@gmail.com',
  phone: '(37) 9 9151-1760',
  phoneLink: '5537991511760',
  // Início da carreira como desenvolvedor (estágio em desenvolvimento web)
  devSince: new Date(2021, 4, 1),
  cv: 'assets/Leandro-Rangel-CV.pdf',
  intro:
    'Desenvolvedor Fullstack com foco em aplicações web escaláveis, bem estruturadas e de fácil manutenção, atuando do back-end ao front-end.',
  about: [
    'Sou desenvolvedor de software Fullstack, com experiência em aplicações web atuando tanto no back-end quanto no front-end, utilizando principalmente C#, .NET, Angular, TypeScript e PostgreSQL.',
    'No back-end, desenvolvo APIs e serviços aplicando Clean Code, DDD e CQRS, com MediatR para desacoplar a lógica de aplicação, RabbitMQ para comunicação entre serviços e Docker para conteinerização. No front-end, construo interfaces reativas e responsivas com Angular, RxJS, SCSS (padrão BEM), TailwindCSS e Angular Material.',
  ],
};

export const SOCIALS: SocialLink[] = [
  { label: 'LinkedIn', icon: 'uil-linkedin', url: 'https://www.linkedin.com/in/leandrorangel94' },
  { label: 'GitHub', icon: 'uil-github-alt', url: 'https://github.com/leandrorangel94' },
  { label: 'E-mail', icon: 'uil-envelope', url: `mailto:${PROFILE.email}` },
];

export const SKILLS: SkillGroup[] = [
  {
    title: 'Back-end',
    subtitle: 'C# e .NET',
    icon: 'uil-server-network',
    items: ['C#', '.NET', 'MediatR', 'DDD', 'CQRS', 'Clean Code', 'RabbitMQ', 'APIs e serviços'],
  },
  {
    title: 'Front-end',
    subtitle: 'Angular e TypeScript',
    icon: 'uil-brackets-curly',
    items: [
      'Angular',
      'TypeScript',
      'RxJS',
      'SCSS + BEM',
      'TailwindCSS',
      'Angular Material',
      'Flexbox',
    ],
  },
  {
    title: 'Dados & DevOps',
    subtitle: 'Bancos, contêineres e pipelines',
    icon: 'uil-database',
    items: [
      'PostgreSQL',
      'SQL',
      'MongoDB',
      'Docker',
      'Git',
      'Azure DevOps',
      'DevExpress (relatórios)',
    ],
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    title: 'Desenvolvedor Back-end',
    place: 'Inovamobil · Divinópolis, MG',
    period: 'Dez 2023 — Presente',
  },
  {
    title: 'Desenvolvedor Front-end',
    place: 'MassMedia · São Paulo, SP',
    period: 'Ago 2023 — Nov 2023',
  },
  {
    title: 'Desenvolvedor Fullstack',
    place: 'dti digital · Belo Horizonte, MG',
    period: 'Abr 2022 — Abr 2023',
  },
  {
    title: 'Desenvolvedor Trainee I',
    place: 'WMI - Wellness Management Innovation · Divinópolis, MG',
    period: 'Nov 2021 — Mar 2022',
  },
  {
    title: 'Estagiário em Desenvolvimento Web',
    place: 'WMI - Wellness Management Innovation',
    period: 'Mai 2021 — Nov 2021',
  },
  {
    title: 'Estagiário em Implantação/Suporte',
    place: 'WMI - Wellness Management Innovation',
    period: 'Fev 2021 — Mai 2021',
  },
  {
    title: 'Estagiário de Suporte Técnico',
    place: 'WMI - Wellness Management Innovation',
    period: 'Ago 2020 — Jan 2021',
  },
  {
    title: 'Estagiário em Infraestrutura de TI',
    place: 'Farmax - Indústria de Cosméticos e Farmacêuticos · Divinópolis, MG',
    period: 'Jun 2018 — Mar 2020',
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    title: 'Bacharelado em Sistemas de Informação',
    place: 'Faculdade Pitágoras · Divinópolis, MG',
    period: '2018 — 2022',
  },
];

export const COMPANIES_COUNT = 5; // Inovamobil, MassMedia, dti digital, WMI, Farmax

export const SERVICES: Service[] = [
  {
    title: 'Desenvolvedor Back-end',
    icon: 'uil-server-network',
    points: [
      'APIs e serviços em .NET e C#.',
      'Arquitetura com DDD e CQRS, usando MediatR.',
      'Comunicação entre serviços com RabbitMQ.',
      'Conteinerização com Docker.',
    ],
  },
  {
    title: 'Desenvolvedor Front-end',
    icon: 'uil-web-grid',
    points: [
      'Interfaces modernas e responsivas em Angular e TypeScript.',
      'Interfaces reativas com RxJS.',
      'Estilos organizados com SCSS, padrão BEM e TailwindCSS.',
      'Componentes com Angular Material.',
    ],
  },
  {
    title: 'Relatórios e Dados',
    icon: 'uil-chart-bar',
    points: [
      'Relatórios corporativos com DevExpress.',
      'Integração de dados do back-end à visualização.',
      'Modelagem e consultas em PostgreSQL e SQL.',
      'MongoDB para cenários que pedem flexibilidade.',
    ],
  },
];

// Projetos exibidos no carrossel. `image` é opcional (ex.: 'assets/img/projeto.jpg').
const GH = 'https://github.com/leandrorangel94';

export const PROJECTS: Project[] = [
  {
    title: 'Minas Explorer',
    description:
      'Guia turístico interativo de Minas Gerais com mapa, filtros por categoria e região, favoritos e roteiros sugeridos. 100% frontend, publicado no GitHub Pages.',
    tags: ['Angular', 'TypeScript', 'Leaflet'],
    url: `${GH}/minas-explorer`,
    demo: 'https://leandrorangel94.github.io/minas-explorer/',
  },
  {
    title: 'ToDo — CQRS, MediatR e FluentValidation',
    description:
      'API de lista de tarefas em .NET 8 com CQRS, MediatR, FluentValidation, Entity Framework Core e PostgreSQL.',
    tags: ['.NET 8', 'CQRS', 'MediatR', 'PostgreSQL'],
    url: `${GH}/ToDo-CQRS-MediatR-FluentValidation`,
  },
  {
    title: 'ToDo — CQRS e EF Core',
    description:
      'API de tarefas em .NET 7 com CQRS (commands/handlers), Entity Framework Core, autenticação JWT e testes com MSTest.',
    tags: ['.NET 7', 'CQRS', 'JWT', 'MSTest'],
    url: `${GH}/todo-cqrs-efcore`,
  },
  {
    title: 'Calculadora de IMC (Flutter)',
    description:
      'App Flutter de cálculo de IMC com cadastro e login de usuários persistidos no Supabase.',
    tags: ['Flutter', 'Dart', 'Supabase'],
    url: `${GH}/ioasys-imc-challenge`,
  },
  {
    title: 'Conversor de Moedas (Flutter)',
    description: 'App Flutter que busca cotações em uma API HTTP e converte valores entre moedas.',
    tags: ['Flutter', 'Dart', 'Dio'],
    url: `${GH}/ioasys-currencies-challenge`,
  },
  {
    title: 'Chuck Norris Jokes (Flutter)',
    description:
      'App Flutter de consumo de API que lista categorias de piadas do Chuck Norris, com lista de tarefas local.',
    tags: ['Flutter', 'Dart', 'Dio'],
    url: `${GH}/ioasys-chuck-norris-challenge`,
  },
  {
    title: 'Lista de Tarefas (Flutter)',
    description: 'App Flutter de lista de tarefas em memória, sem dependências externas.',
    tags: ['Flutter', 'Dart'],
    url: `${GH}/ioasys-tasks-challenge`,
  },
  {
    title: 'Pokédex (Flutter)',
    description: 'Pokédex em Flutter com MobX e Provider; projeto em estágio inicial.',
    tags: ['Flutter', 'Dart', 'MobX'],
    url: `${GH}/ioasys-pokedex-challenge`,
  },
];
