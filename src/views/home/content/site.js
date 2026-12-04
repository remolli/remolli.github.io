/**
 * Conteúdo do portfólio em um lugar só.
 *
 * Regra ao editar: **nada aqui pode ser promessa que não se sustenta.** Cada
 * projeto descreve o que existe de fato, e os números são verificáveis (teste
 * contado na suíte, app publicado nas lojas). Um portfólio que infla some com
 * a primeira pergunta técnica do comprador.
 */

export const projects = [
  {
    title: 'Foco no Treino',
    kind: 'App publicado',
    featured: true,
    accent: '#00E676',
    summary:
      'App de treino e cárdio que funciona inteiro sem internet. Calcula o gasto calórico pelo corpo da pessoa e, com relógio pareado, pelo batimento real — em vez da média fixa dos aparelhos de academia.',
    highlights: [
      'Publicado na App Store e no Google Play',
      'Banco local com migrações versionadas e testadas',
      'Assinatura in-app, anúncios e plano gratuito',
      'HealthKit no iOS e Health Connect no Android',
    ],
    stack: ['Flutter', 'Dart', 'Drift / SQLite', 'Firebase', 'HealthKit', 'Health Connect'],
    links: [
      { label: 'Ver a landing', href: '/foco-no-treino', internal: true },
    ],
  },
  {
    title: 'O Ano do Grupo',
    kind: 'Produto pago',
    accent: '#F59E0B',
    summary:
      'Retrospectiva anual de grupo de WhatsApp. A pessoa joga o arquivo exportado na tela e recebe 21 cards: ranking, "quem disse isso?", Rei do Áudio, palavra do ano, card de cada integrante.',
    highlights: [
      'O processamento acontece dentro do navegador: a conversa nunca sai do aparelho',
      'Cards com nome ficam bloqueados até o pagamento',
      'Produto sazonal, do zero ao checkout',
    ],
    stack: ['JavaScript', 'TypeScript', 'Cloudflare Workers', 'Processamento no cliente'],
    links: [{ label: 'retro.anodogrupo.workers.dev', href: 'https://retro.anodogrupo.workers.dev' }],
  },
  {
    title: 'Me Libera Aí',
    kind: 'Sistema completo',
    accent: '#22D3EE',
    summary:
      'Controle de entrada de condomínio em três peças que conversam: a API que manda nas regras, o aplicativo do morador e do porteiro, e o painel de quem administra.',
    highlights: [
      'API em Java com Spring Boot',
      'Aplicativo em Flutter para morador e portaria',
      'Painel administrativo em Vue',
      'Projetado por mim de ponta a ponta — modelagem, API, app e painel',
    ],
    stack: ['Java', 'Spring Boot', 'Flutter', 'Vue.js', 'PostgreSQL'],
    links: [],
  },
  {
    title: 'App Base',
    kind: 'Base reutilizável',
    accent: '#7C5CFF',
    summary:
      'O esqueleto que uso para começar app novo sem refazer o de sempre: autenticação, termos legais, navegação com shell, push e atualização forçada já montados.',
    highlights: [
      'Injeção de dependência, camada de rede, tema e tratamento de erro padronizados',
      'Integrações Firebase de push e force-update prontas',
      'Nasceu de um blueprint escrito a partir de projeto real',
    ],
    stack: ['Flutter', 'Dart', 'Firebase'],
    links: [],
  },
  {
    title: 'SearchMovie',
    kind: 'Integração com API',
    accent: '#EC4899',
    summary:
      'Busca de filmes consumindo a API pública do OMDB, com a interface servida pelo próprio back-end.',
    highlights: [
      'Consumo e tratamento de API externa',
      'Publicado em nuvem',
    ],
    stack: ['ASP.NET', 'C#', '.NET'],
    links: [{ label: 'searchmovie.azurewebsites.net', href: 'https://searchmovie.azurewebsites.net' }],
  },
]

export const skillGroups = [
  {
    icon: 'pi pi-mobile',
    title: 'Mobile',
    body: 'Aplicativo publicado nas duas lojas, com o que isso cobra de verdade: banco local com migração versionada, assinatura in-app, permissões sensíveis e revisão de loja.',
    items: ['Flutter', 'Dart', 'Drift / SQLite', 'HealthKit', 'Health Connect', 'In-app purchase', 'AdMob', 'React Native'],
  },
  {
    icon: 'pi pi-desktop',
    title: 'Front-end',
    body: 'Interface que aguenta uso real: responsiva de verdade, acessível, e rápida porque foi medida — não porque parecia rápida na minha máquina.',
    items: ['Vue.js', 'Vuex', 'Vue Router', 'PrimeVue', 'JavaScript ES6+', 'HTML semântico', 'CSS / SCSS'],
  },
  {
    icon: 'pi pi-server',
    title: 'Back-end',
    body: 'API que outra pessoa consegue consumir sem me perguntar nada: contrato documentado, autenticação, versionamento e erro que diz o que fazer.',
    items: ['Java', 'Spring Boot', 'JPA', '.NET / C#', 'Python', 'REST', 'JWT', 'Swagger / OpenAPI', 'Docker'],
  },
  {
    icon: 'pi pi-database',
    title: 'Dados',
    body: 'Modelagem pensada para o dado continuar certo depois de um ano de uso, e consulta que não degrada quando a tabela cresce.',
    items: ['PostgreSQL', 'Modelagem relacional', 'Índices', 'Procedures', 'Migrações versionadas'],
  },
]

export const services = [
  {
    icon: 'pi pi-mobile',
    title: 'Aplicativo mobile',
    body: 'Do primeiro rascunho até o app na App Store e no Google Play, com o que ninguém mostra no portfólio: formulário de privacidade, revisão de loja, assinatura e atualização.',
    edge: 'Já passei por rejeição de loja e sei o que elas cobram.',
  },
  {
    icon: 'pi pi-desktop',
    title: 'Sistema web e painel',
    body: 'Painel administrativo e site que a sua equipe usa todo dia. Interface responsiva, com o fluxo desenhado em cima de como o trabalho acontece de verdade.',
    edge: 'Layout próprio, não template trocado de cor.',
  },
  {
    icon: 'pi pi-server',
    title: 'API e integração',
    body: 'A camada que faz seus sistemas conversarem — com documentação, autenticação e versionamento, para a próxima pessoa não precisar me procurar.',
    edge: 'Contrato documentado e erro que explica o motivo.',
  },
  {
    icon: 'pi pi-box',
    title: 'O produto inteiro',
    body: 'App, API, painel, banco, pagamento, loja e páginas legais. É o que eu mais faço: assumir o produto completo em vez de uma peça dele.',
    edge: 'Um responsável só, do banco à loja.',
  },
]

/**
 * O bloco de IA. Escrito no concreto de propósito: "uso IA" não diz nada e
 * hoje todo mundo fala. O que diferencia é dizer o que muda no processo e o
 * que continua sendo responsabilidade minha.
 */
export const aiPractice = {
  eyebrow: 'Como eu trabalho hoje',
  title: 'IA no fluxo de desenvolvimento — e revisão humana no que importa',
  lead: 'Uso IA como parte do processo, não como enfeite de currículo. Ela acelera o que é mecânico e me libera para o que decide se o produto presta: arquitetura, regra de negócio e os casos que ninguém pensou.',
  points: [
    {
      icon: 'pi pi-bolt',
      title: 'Entrega mais rápida',
      body: 'Código repetitivo, migração, teste e refatoração ampla saem em uma fração do tempo. Isso vira prazo menor e orçamento menor para você.',
    },
    {
      icon: 'pi pi-shield',
      title: 'Revisão é minha',
      body: 'Nada entra sem eu ler e entender. IA erra com confiança, e aceitar sugestão sem conferir é como o bug caro entra no sistema.',
    },
    {
      icon: 'pi pi-check-circle',
      title: 'Teste junto, não depois',
      body: 'Cada correção nasce com o teste que pega o defeito — provado revertendo a correção para ver o teste falhar. É assim que o conserto não volta.',
    },
    {
      icon: 'pi pi-compass',
      title: 'Decisão continua humana',
      body: 'Modelagem de dados, fluxo do usuário e o que entra ou fica fora do escopo são escolhas de engenharia. IA ajuda a explorar; a conta é minha.',
    },
  ],
}

export const social = [
  { icon: 'pi pi-github', label: 'GitHub', href: 'https://github.com/remolli' },
  { icon: 'pi pi-linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/evandro-remolli/' },
  { icon: 'pi pi-envelope', label: 'E-mail', href: 'mailto:remollievandro@gmail.com' },
]

export const navLinks = [
  { label: 'Início', hash: '#home' },
  { label: 'Serviços', hash: '#servicos' },
  { label: 'Projetos', hash: '#projetos' },
  { label: 'IA no fluxo', hash: '#ia' },
  { label: 'Habilidades', hash: '#skills' },
  { label: 'Contato', hash: '#contatos' },
]
