import type { FaqItem } from '@/src/lib/seo-schemas';

export interface ServiceAeoSection {
  question: string;
  paragraphs: string[];
}

export interface ServiceAeoData {
  slug: string;
  badge: string;
  accent: 'blue' | 'purple' | 'emerald';
  title: string;
  metaTitle: string;
  metaDescription: string;
  directAnswer: string;
  deliverables: string[];
  sections: ServiceAeoSection[];
  faqs: FaqItem[];
  relatedProjectsHref: string;
  relatedProjectsLabel: string;
  contactType: string;
  whatsappText: string;
}

export const SERVICE_AEO_PAGES: ServiceAeoData[] = [
  {
    slug: 'gestao-de-redes-sociais',
    badge: 'Social Media & Conteúdo Estratégico',
    accent: 'purple',
    title: 'Gestão de Redes Sociais e Criação de Conteúdo para Empresas',
    metaTitle: 'Gestão de Redes Sociais e Conteúdo (Instagram, Facebook e TikTok)',
    metaDescription:
      'Gestão completa de Instagram, Facebook e TikTok com roteiros práticos, edição e posicionamento para empresas e profissionais sem tempo para produzir conteúdo.',
    directAnswer:
      'A gestão de redes sociais da MAGE Comunicação assume o planejamento, roteirização, design, edição de vídeos e publicações no Instagram, Facebook, TikTok e demais canais. Nosso método foi criado para empresas e profissionais liberais que têm pouca disponibilidade ou dificuldade para criar conteúdo, mas querem construir autoridade e gerar demanda qualificada com constância.',
    deliverables: [
      'Gestão multiplataforma (Instagram, Facebook, TikTok e outros canais)',
      'Roteiros objetivos para gravação rápida (mesmo com agenda corrida)',
      'Edição dinâmica de Reels e vídeos curtos com identidade visual',
      'Design de carrosséis educativos e posicionamento de marca',
      'Calendário editorial estratégico e análise mensal de métricas',
      'Integração com tráfego pago, site e WhatsApp comercial',
    ],
    sections: [
      {
        question: 'Como funciona a gestão de redes sociais para quem não tem tempo para criar conteúdo?',
        paragraphs: [
          'A maior trava de empresários, médicos, advogados e especialistas não é falta de conhecimento — é falta de tempo e clareza sobre o que gravar. Na MAGE, substituímos o improviso por uma rotina simples: nós estudamos o seu mercado, mapeamos as dúvidas reais dos seus clientes e entregamos roteiros curtos e naturais.',
          'Em poucos blocos objetivos de gravação por mês, você registra sua fala com segurança — e a nossa equipe assume toda a edição, legendagem, design de carrosséis, legendas estratégicas e calendário de publicações.',
        ],
      },
      {
        question: 'A MAGE gerencia apenas o Instagram ou também Facebook, TikTok e outras redes?',
        paragraphs: [
          'Trabalhamos com distribuição inteligente multiplataforma. O mesmo esforço criativo é adaptado para performar no Instagram (Reels, Carrosséis e Stories estratégicos), Facebook, TikTok e outros canais onde seu público consome conteúdo.',
          'Assim, sua empresa multiplica o alcance orgânico e reforça a presença da marca sem precisar gravar um material diferente do zero para cada rede.',
        ],
      },
      {
        question: 'Qual a diferença entre postar por postar e ter uma estratégia de conteúdo?',
        paragraphs: [
          'Perfis que publicam apenas artes genéricas ou datas comemorativas raramente geram pedidos de orçamento. Nossa linha editorial combina três pilares: conteúdo de descoberta (para atrair novos clientes), conteúdo de autoridade (para provar domínio técnico sem expor você a formatos constrangedores) e conteúdo de conversão (direcionando para o WhatsApp ou site).',
          'Todo mês acompanhamos alcance, visitas ao perfil, engajamento e cliques no link para ajustar formatos com base em dados reais.',
        ],
      },
      {
        question: 'A gestão de redes sociais funciona integrada ao site e ao Google?',
        paragraphs: [
          'Sim. Na MAGE, comunicação e tecnologia trabalham como um único ecossistema. Quando um potencial cliente descobre sua empresa no Instagram ou TikTok, ele frequentemente pesquisa seu nome no Google ou clica no link da bio.',
          'Ao alinhar redes sociais, site rápido e Perfil da Empresa no Google, sua marca passa credibilidade imediata em todos os pontos de contato e converte muito mais.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Eu preciso aparecer em vídeos para contratar a gestão de redes sociais?',
        answer:
          'Não é obrigatório, mas gravar vídeos curtos acelera muito a conexão e a confiança do público. Se você já grava ou deseja começar, enviamos roteiros práticos e orientações simples. Se preferir iniciar sem vídeo, estruturamos carrosséis, criativos de autoridade e narrativas visuais sob medida.',
      },
      {
        question: 'Quanto tempo leva para começar a ver resultados nas redes sociais?',
        answer:
          'Já nas primeiras 4 semanas seu perfil ganha clareza visual, posicionamento profissional e constância. O ganho composto de alcance orgânico, autoridade e geração recorrente de contatos se consolida normalmente entre 60 e 90 dias de execução contínua.',
      },
      {
        question: 'A MAGE atende empresas fora do Rio de Janeiro?',
        answer:
          'Sim. Temos base no Rio de Janeiro (RJ) e atendemos clientes em todo o Brasil de forma 100% remota, com reuniões de alinhamento, envio ágil de roteiros e acompanhamento direto pelo WhatsApp.',
      },
      {
        question: 'Vocês também cuidam de tráfego pago (anúncios) junto com o social media?',
        answer:
          'Sim. Podemos integrar a gestão orgânica de redes sociais com campanhas de tráfego pago (Meta Ads e Google Ads) para impulsionar os melhores conteúdos e acelerar a chegada de leads qualificados.',
      },
    ],
    relatedProjectsHref: '/projetos/redes-sociais',
    relatedProjectsLabel: 'Ver cases e prints de Redes Sociais',
    contactType: 'branding',
    whatsappText: 'Olá! Gostaria de saber mais sobre a Gestão de Redes Sociais da MAGE.',
  },
  {
    slug: 'criacao-de-sites-e-landing-pages',
    badge: 'Desenvolvimento Web de Alta Performance',
    accent: 'blue',
    title: 'Criação de Sites Institucionais e Landing Pages de Alta Conversão',
    metaTitle: 'Criação de Sites e Landing Pages Rápidas em Next.js com SEO',
    metaDescription:
      'Criamos sites institucionais rápidos em Next.js e landing pages de alta conversão com SEO técnico, Core Web Vitals otimizados e atendimento nacional.',
    directAnswer:
      'A MAGE Comunicação desenvolve sites institucionais, landing pages e páginas de vendas em Next.js com foco em carregamento ultrarrápido, SEO técnico e conversão de leads. Entregamos estrutura própria, design exclusivo responsivo e integração direta com WhatsApp, formulários e Google Analytics 4.',
    deliverables: [
      'Sites institucionais exclusivos em Next.js (SSR/SSG nativo)',
      'Landing pages e páginas de vendas focadas em conversão',
      'Otimização para PageSpeed (Core Web Vitals) no mobile e desktop',
      'SEO técnico completo (sitemap, schema JSON-LD, canonical e OpenGraph)',
      'Integração com WhatsApp, formulários, CRM e Google Analytics 4',
      'Suporte, segurança HTTPS/CSP e manutenção contínua',
    ],
    sections: [
      {
        question: 'Por que desenvolver seu site em Next.js em vez de templates lentos?',
        paragraphs: [
          'Sites construídos em plataformas pesadas e cheias de plugins costumam demorar vários segundos para abrir no celular, derrubam a nota no Google PageSpeed e fazem clientes fecharem a página antes mesmo de ler sua oferta.',
          'Com engenharia moderna em Next.js, sua página entrega HTML pré-renderizado de forma quase instantânea, imagens leves em AVIF/WebP e código limpo — favorecendo tanto o ranqueamento no Google quanto a taxa de conversão de anúncios.',
        ],
      },
      {
        question: 'Qual a diferença entre um site institucional e uma landing page?',
        paragraphs: [
          'O site institucional apresenta sua empresa de forma completa (serviços, portfólio, sobre nós, conteúdos e contato), fortalecendo autoridade de marca e capturando tráfego orgânico em múltiplas buscas no Google.',
          'Já a landing page é uma página focada em um único serviço ou campanha, desenhada sem distrações para converter visitantes vindos do Google Ads, Instagram ou Google Meu Negócio em contatos imediatos no WhatsApp ou formulário.',
        ],
      },
      {
        question: 'Como a MAGE garante que o site seja encontrado no Google e por IAs?',
        paragraphs: [
          'Todo projeto nasce com SEO estrutural desde a primeira linha de código: hierarquia semântica correta de títulos (H1, H2, H3), metadados exclusivos por página, dados estruturados (Schema.org JSON-LD), sitemap automático, robots.txt liberando buscadores e IAs, além de arquivo llms.txt.',
          'Também configuramos o Google Analytics 4 com rastreamento de cliques em botões estratégicos para que você saiba exatamente quais seções geram mais contatos.',
        ],
      },
      {
        question: 'Qual o prazo e as etapas para criar um site na MAGE?',
        paragraphs: [
          'O prazo médio varia entre 15 e 30 dias úteis, conforme o escopo. Começamos pelo diagnóstico e arquitetura de copy voltada ao seu público, seguimos para o design UI/UX exclusivo, desenvolvimento em Next.js, testes rigorosos de velocidade/SEO e publicação no seu domínio oficial.',
        ],
      },
    ],
    faqs: [
      {
        question: 'O site desenvolvido pela MAGE funciona bem no celular?',
        answer:
          'Sim. Mais de 75% dos acessos hoje acontecem em smartphones, por isso projetamos cada tela com foco mobile-first, botões fáceis de tocar, carregamento rápido em 4G e integração direta com WhatsApp.',
      },
      {
        question: 'Eu preciso já ter domínio e hospedagem antes de contratar?',
        answer:
          'Não precisa. Orientamos na compra do domínio no Registro.br (sempre no seu nome/CNPJ) e configuramos toda a publicação em infraestrutura moderna de alta disponibilidade como a Vercel.',
      },
      {
        question: 'Consigo atualizar conteúdos ou casos no meu site depois de pronto?',
        answer:
          'Sim. Podemos entregar desde páginas estáticas enxutas até um painel administrativo próprio e seguro (com login e 2FA) para você publicar artigos, cases ou atualizar informações sem depender de código.',
      },
      {
        question: 'O site já vem pronto para receber campanhas de Google Ads e Meta Ads?',
        answer:
          'Sim. Entregamos o site com carregamento rápido (melhorando o Índice de Qualidade no Google Ads), Google Analytics 4 configurado com eventos de conversão e compatível com Pixel/GTM.',
      },
    ],
    relatedProjectsHref: '/projetos/sites',
    relatedProjectsLabel: 'Explorar portfólio de Sites & Landing Pages',
    contactType: 'web',
    whatsappText: 'Olá! Gostaria de solicitar um orçamento para criação de site ou landing page.',
  },
  {
    slug: 'perfil-da-empresa-no-google-seo',
    badge: 'Busca Local & SEO Técnico',
    accent: 'emerald',
    title: 'Criação e Gestão de Perfil da Empresa no Google com SEO',
    metaTitle: 'Gestão de Perfil da Empresa no Google (Google Meu Negócio) & SEO',
    metaDescription:
      'Criação, otimização e gestão do Perfil da Empresa no Google (Google Meu Negócio) integrada a SEO local para gerar ligações, rotas e contatos orgânicos.',
    directAnswer:
      'A MAGE Comunicação cria, otimiza e gerencia o Perfil da Empresa no Google (antigo Google Meu Negócio) integrado a estratégias de SEO local e técnico. O objetivo é posicionar sua marca nas buscas do Google e Google Maps exatamente no momento em que o cliente procura pelo seu serviço.',
    deliverables: [
      'Criação, verificação e blindagem do Perfil da Empresa no Google',
      'Otimização de categorias primária/secundárias, descrição e serviços',
      'Padronização NAP (Nome, Endereço e Telefone) entre Google e site',
      'Rotina de postagens, fotos estratégicas e respostas a avaliações',
      'Integração com links rastreáveis (UTM) e Google Analytics 4',
      'SEO técnico e de conteúdo no site para reforçar autoridade local',
    ],
    sections: [
      {
        question: 'Por que o Perfil da Empresa no Google gera clientes mais prontos para comprar?',
        paragraphs: [
          'Diferente das redes sociais — onde a pessoa está se distraindo —, quem pesquisa no Google ou no Google Maps já tem uma necessidade ativa naquele instante (como procurar um médico, clínica, escritório ou serviço próximo).',
          'Um perfil bem estruturado, com categorias corretas, boas avaliações e informações atualizadas aparece no topo do mapa local e gera ligações, solicitações de rota e cliques diretos para o seu WhatsApp ou site todos os dias sem custo por clique.',
        ],
      },
      {
        question: 'O que a MAGE faz na otimização e gestão mensal do Perfil no Google?',
        paragraphs: [
          'Começamos por uma auditoria completa: corrigimos categorias principais e secundárias, cadastramos cada serviço com palavras-chave reais de busca, ajustamos horários, área de cobertura, atributos e descrição estratégica.',
          'Na gestão contínua, mantemos o perfil ativo com atualizações periódicas, fotos otimizadas, perguntas frequentes (FAQ no perfil), estratégia ética para conquistar novas avaliações 5 estrelas e monitoramento mensal dos termos que mais geram cliques.',
        ],
      },
      {
        question: 'Como o SEO do site potencializa o Perfil da Empresa no Google?',
        paragraphs: [
          'O algoritmo local do Google cruza os sinais do seu Perfil no Maps com a relevância do seu site. Quando o site possui dados estruturados (Schema LocalBusiness/ProfessionalService), páginas focadas nos seus serviços e consistência de endereço e telefone, ambos sobem juntos nas pesquisas.',
          'Além disso, usamos links com parâmetros UTM para medir exatamente quantos acessos e cliques no WhatsApp vieram do seu Perfil no Google.',
        ],
      },
      {
        question: 'Empresas de atendimento remoto ou área de cobertura também podem usar o Google?',
        paragraphs: [
          'Sim. Mesmo negócios que atendem em domicílio, por hora marcada ou em toda uma região/estado podem configurar corretamente sua área de cobertura no Perfil da Empresa no Google sem precisar expor endereço residencial, seguindo integralmente as diretrizes do Google.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Se minha empresa já tem perfil no Google, a MAGE faz a otimização?',
        answer:
          'Sim. A maioria dos perfis já existentes está subaproveitada — com categoria genérica, serviços vazios e zero rotina de atualização. Assumimos a otimização completa mantendo todo o histórico e avaliações já conquistadas.',
      },
      {
        question: 'Quanto tempo leva para melhorar o posicionamento no Google Maps?',
        answer:
          'Muitas melhorias de descoberta e cliques aparecem já nas primeiras 3 a 6 semanas após a otimização estrutural. A consolidação nas primeiras posições locais evolui continuamente entre 60 e 90 dias com postagens, avaliações e SEO no site.',
      },
      {
        question: 'Posso acompanhar os resultados do meu Perfil no Google?',
        answer:
          'Sim. Apresentamos comparativos claros de antes e depois com visualizações no Google e Maps, pesquisas realizadas, cliques no site/WhatsApp, ligações e solicitações de rota.',
      },
      {
        question: 'A MAGE ajuda caso o perfil esteja suspenso ou sem verificação?',
        answer:
          'Orientamos no processo de verificação oficial e adequação às diretrizes de nome, endereço e documentação exigidas pelo Google para manter o perfil seguro e ativo.',
      },
    ],
    relatedProjectsHref: '/projetos/perfil-google',
    relatedProjectsLabel: 'Ver cases e prints de Perfis no Google',
    contactType: 'web',
    whatsappText: 'Olá! Quero saber mais sobre criação/gestão de Perfil da Empresa no Google e SEO.',
  },
];

export function getServiceAeoBySlug(slug: string): ServiceAeoData | undefined {
  return SERVICE_AEO_PAGES.find((s) => s.slug === slug);
}
