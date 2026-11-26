import { CaseStudy, Profile, SideProject, SkillGroup } from './portfolio.model';

/*
 * Todo o conteúdo do site fica neste arquivo.
 * Para atualizar textos, projetos ou links, edite apenas aqui.
 */

export const PROFILE: Profile = {
  name: 'Vitor Manzano Villela Dias',
  shortName: 'Vitor Manzano',
  role: 'Desenvolvedor .NET & Angular | Estudante de Engenharia de Software',
  tagline:
    'Construo back-ends .NET com arquitetura documentada, testes automatizados e CI, e as interfaces Angular que os entregam.',
  location: 'Campinas-SP',
  availability: 'Buscando estágio em Campinas ou remoto',
  email: 'vimanzanovillela@gmail.com',
  github: { label: 'github.com/vitormanzano', url: 'https://github.com/vitormanzano' },
  linkedin: {
    label: 'linkedin.com/in/vitor-manzano',
    url: 'https://www.linkedin.com/in/vitor-manzano-345003305',
  },
  resumeUrl: 'docs/curriculo-vitor-manzano.pdf',
  highlights: [
    'Eng. de Software · PUC-Campinas',
    'CS50x · Harvard',
    'Monitor de Python e Álgebra Linear',
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'actionin',
    name: 'ActionIn',
    context: 'Projeto pessoal',
    status: 'Em desenvolvimento',
    summary:
      'Rede social em que você inicia uma atividade e seus amigos veem, em tempo real, o que você está fazendo e há quanto tempo. Construído para seguir o padrão de trabalho de um desenvolvedor pleno.',
    role: 'Autor único: requisitos, arquitetura, back-end, front-end e CI',
    team: 'Solo',
    period: '2026 · atual',
    stack: [
      '.NET 10',
      'C#',
      'ASP.NET Core',
      'EF Core',
      'PostgreSQL',
      'MediatR',
      'FluentValidation',
      'xUnit',
      'Testcontainers',
      'Angular 22',
      'Docker',
      'GitHub Actions',
    ],
    problem:
      'Compartilhar o que você está fazendo agora, e não o que já fez. O projeto também é meu laboratório para aplicar, em código real, práticas que vejo em times maduros: requisitos escritos antes do código, decisões registradas e regras verificadas por testes.',
    decisions: [
      'Monólito modular com 4 bounded contexts (Authentication, Action, Friends e Profile), cada um com Domain, Application e Data separados.',
      'Result Pattern em vez de exceções para regras de negócio, convertido em ProblemDetails com o status HTTP correto.',
      'Domain events disparados pelos aggregates e publicados depois do SaveChanges por um interceptor do EF Core.',
      'Pipeline behaviors do MediatR para validação (FluentValidation) e logging, fora dos handlers.',
    ],
    challenges: [
      'Definir fronteiras entre módulos sem criar acoplamento entre eles.',
      'Separar erro esperado de bug: uma regra violada vira 400 ou 409, e só uma falha real vira 500.',
    ],
    results: [
      '11 requisitos funcionais documentados e 9 ADRs (Architecture Decision Records).',
      'CI que compila com -warnaserror e roda testes unitários, de arquitetura (NetArchTest) e de integração com PostgreSQL real via Testcontainers.',
      'Cadastro de conta funcionando de ponta a ponta. Os outros módulos seguem um roadmap de 9 fases.',
    ],
    repoUrl: 'https://github.com/vitormanzano/ActionIn',
    diagram: [
      { label: 'Cliente', items: ['Angular 22'] },
      { label: 'API', items: ['ASP.NET Core', 'MediatR pipeline'] },
      { label: 'Módulos', items: ['Authentication', 'Action', 'Friends', 'Profile'] },
      { label: 'Dados', items: ['EF Core', 'PostgreSQL'] },
    ],
  },
  {
    id: 'votebem',
    name: 'VoteBem',
    context: 'Projeto Integrador V · PUC-Campinas',
    summary:
      'Plataforma de transparência eleitoral que reúne dados públicos e responde às perguntas dos eleitores com IA, sempre citando a fonte.',
    role: 'Responsável por ETL, back-end e IA',
    team: 'Equipe de 6 pessoas',
    period: '2026',
    stack: [
      'Python',
      '.NET 10',
      'PostgreSQL 16',
      'pgvector',
      'FastAPI',
      'Llama 3.3 70B (Groq)',
      'Embeddings',
      'Docker',
    ],
    problem:
      'Os dados eleitorais são públicos, mas ficam espalhados entre TSE, Câmara, Senado e Diário Oficial, em formatos difíceis de consultar. O eleitor comum não consegue cruzar essas informações antes de votar.',
    decisions: [
      'Pipeline ETL em Python que extrai os dados do TSE para um modelo relacional de 15 tabelas (eleições, candidaturas, bens, despesas e propostas).',
      'RAG: os planos de governo são divididos em trechos e guardados com embeddings de 384 dimensões no pgvector, para que cada resposta se apoie em um documento real.',
      'Serviço de IA isolado em FastAPI e consumido pela API .NET, para que cada parte evolua e seja testada separadamente.',
      'Dump do banco versionado no repositório, para que qualquer pessoa da equipe suba o ambiente completo com Docker.',
    ],
    challenges: [
      'Evitar respostas inventadas pelo modelo: a busca vetorial limita o contexto aos trechos oficiais.',
      'Integrar três serviços em linguagens diferentes dentro de uma equipe de 6 pessoas.',
    ],
    results: [
      'Arquitetura em três serviços (ETL, API e IA) rodando com Docker Compose.',
      'Base com dados do TSE, trechos vetorizados e resumos por tema, pronta para o chatbot.',
    ],
    repoUrl: 'https://github.com/vitormanzano/VoteBem',
    diagram: [
      { label: 'Fontes', items: ['TSE', 'Câmara', 'Senado', 'Diário Oficial'] },
      { label: 'ETL', items: ['Python'] },
      { label: 'Dados', items: ['PostgreSQL 16', 'pgvector'] },
      { label: 'Serviços', items: ['API .NET 10', 'IA · FastAPI + LLM'] },
    ],
  },
  {
    id: 'cnpem',
    name: 'Monitoramento cardíaco · CNPEM',
    context: 'Parceria PUC-Campinas × CNPEM',
    summary:
      'Rede de coletores Raspberry Pi que mantém um fluxo contínuo de frequência cardíaca enquanto o pesquisador se desloca pelo laboratório, com painel web ao vivo.',
    role: 'Requisitos, painel web e fundamentação teórica',
    team: 'Equipe acadêmica',
    period: '2026',
    stack: [
      'Python',
      'asyncio',
      'Bleak (BLE)',
      'MQTT',
      'HiveMQ',
      'Raspberry Pi',
      'Docker Compose',
      'pytest',
    ],
    problem:
      'A pulseira cardíaca usa Bluetooth Low Energy, com alcance de cerca de 10 metros, e aceita uma conexão por vez. Quando o pesquisador anda pelo laboratório, a leitura cai.',
    decisions: [
      'Toda a coordenação passa por um broker MQTT: nenhuma máquina conversa diretamente com outra.',
      'Handoff do tipo "soltar e disputar": o coletor com sinal fraco libera a pulseira e quem tiver o melhor RSSI assume, com margem de 5 dB para evitar troca constante.',
      'Uma única imagem Docker para coletor, coordenador e painel, separados por profiles do Compose.',
    ],
    challenges: [
      'A pulseira para de anunciar enquanto está conectada, então a troca de coletor precisa ser coordenada.',
    ],
    results: [
      'Protótipo funcionando com painel web que mostra frequência cardíaca, força do sinal e histórico de 15 minutos de cada pulseira.',
    ],
    repoUrl: 'https://github.com/vitormanzano/cnpem-projeto13-frente3',
    diagram: [
      { label: 'Sensor', items: ['Pulseira Polar (BLE)'] },
      { label: 'Borda', items: ['Coletores Raspberry Pi'] },
      { label: 'Integração', items: ['Broker MQTT'] },
      { label: 'Central', items: ['Coordenador', 'Painel web'] },
    ],
  },
];

export const SIDE_PROJECTS: SideProject[] = [
  {
    name: 'MyExpensesAPI',
    description:
      'API de controle de despesas e receitas com arquitetura limpa, Unit of Work e repositórios.',
    stack: ['.NET 8', 'xUnit', 'Clean Architecture'],
    url: 'https://github.com/vitormanzano/MyExpensesApi',
  },
  {
    name: 'FitLink',
    description: 'Web API RESTful para gerenciar treinos personalizados, alunos e instrutores.',
    stack: ['.NET 8', 'MongoDB', 'REST'],
    url: 'https://github.com/vitormanzano/FitLink-PI4-Turma2-18',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Back-end',
    skills: [
      'C#',
      '.NET / ASP.NET Core',
      'Entity Framework Core',
      'APIs REST',
      'MediatR',
      'DDD',
      'Python',
    ],
  },
  {
    title: 'Front-end',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Dados e IA',
    skills: ['SQL', 'PostgreSQL', 'MongoDB', 'pgvector', 'ETL em Python', 'RAG com embeddings'],
  },
  {
    title: 'Ferramentas e práticas',
    skills: ['Git e GitHub', 'Docker', 'GitHub Actions', 'xUnit e Testcontainers', 'Linux', 'ADRs'],
  },
];
