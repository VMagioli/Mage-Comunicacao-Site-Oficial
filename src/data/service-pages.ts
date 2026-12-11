import type { FaqItem } from '@/src/lib/seo-schemas';

export interface ServiceAeoSection {
  question: string;
  paragraphs: string[];
}

export interface ServiceAeoData {
  slug: string;
  badge: string;
  accent: 'blue' | 'purple' | 'emerald' | 'cyan';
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
    badge: 'Google Meu Negócio • SEO, GEO & AEO',
    accent: 'emerald',
    title: 'Gestão de Perfil da Empresa no Google, SEO, GEO e AEO',
    metaTitle: 'Perfil da Empresa no Google, SEO, GEO e AEO para Empresas',
    metaDescription:
      'Criação, gestão e atualização do Perfil da Empresa no Google integrados a SEO, GEO e AEO para gerar visualizações, rotas, ligações e citações em IAs.',
    directAnswer:
      'A MAGE Comunicação cria, otimiza e mantém atualizado o Perfil da Empresa no Google (Google Meu Negócio) integrado a estratégias de SEO, GEO e AEO. Assim, sua empresa aparece no topo do Google e do Google Maps para quem já busca seu serviço e passa a ser recomendada por inteligências artificiais como ChatGPT, Gemini e Perplexity.',
    deliverables: [
      'Criação, verificação e otimização completa do Perfil da Empresa no Google',
      'Gestão e atualização contínua (fotos, postagens, serviços e horários)',
      'Estratégia para conquistar e responder avaliações 5 estrelas',
      'SEO técnico e local para ranqueamento orgânico no Google e Maps',
      'GEO e AEO: estruturação de dados e conteúdo para citação em IAs',
      'Monitoramento de visualizações, ligações, rotas e cliques com UTM/GA4',
    ],
    sections: [
      {
        question: 'Quais benefícios reais de ter e manter o Perfil da Empresa no Google atualizado?',
        paragraphs: [
          'Diferente das redes sociais — onde o público está apenas navegando —, quem pesquisa no Google ou no Google Maps já está pronto para contratar. Um perfil completo e atualizado com frequência aparece nas primeiras posições locais e gera ligações, solicitações de rota e cliques diretos para o seu WhatsApp ou site todos os dias sem pagar por clique.',
          'Manter o perfil vivo com postagens, novas fotos, catálogo de serviços atualizado e respostas rápidas às avaliações envia sinais constantes de relevância ao algoritmo do Google, protege sua conta contra concorrentes e aumenta drasticamente a confiança de quem encontra sua empresa pela primeira vez.',
        ],
      },
      {
        question: 'O que são SEO, GEO e AEO e como eles multiplicam os resultados do Google?',
        paragraphs: [
          'SEO (Search Engine Optimization) posiciona seu site e seu perfil nas buscas tradicionais do Google. Já AEO (Answer Engine Optimization) e GEO (Generative Engine Optimization) estruturam seus conteúdos, FAQs e dados estruturados (Schema.org e llms.txt) para que buscadores de resposta e IAs generativas como Google Gemini, ChatGPT e Perplexity entendam sua autoridade e recomendem sua marca.',
          'Na MAGE, unimos as três frentes com o Perfil da Empresa no Google para garantir que sua empresa seja encontrada tanto na busca tradicional quanto na busca conversacional por IA.',
        ],
      },
      {
        question: 'O que está incluído na gestão contínua do Perfil da Empresa no Google na MAGE?',
        paragraphs: [
          'Começamos por uma auditoria completa: definimos categorias primária e secundárias estratégicas, descrevemos cada serviço com palavras-chave reais de busca, padronizamos nome, endereço e telefone (NAP) entre o site e o Google e configuramos links com UTM para medir conversões no GA4.',
          'No acompanhamento contínuo, realizamos atualizações periódicas, otimização visual de fotos, perguntas e respostas no perfil, rotina de avaliações e relatórios claros comparando a evolução de antes e depois.',
        ],
      },
      {
        question: 'Empresas com atendimento remoto ou área de cobertura também podem usar o Google?',
        paragraphs: [
          'Sim. Negócios com atendimento em domicílio, por hora marcada ou atendimento remoto podem configurar sua área de cobertura corretamente no Perfil da Empresa no Google sem expor endereço residencial, seguindo 100% das diretrizes oficiais.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Se minha empresa já tem perfil no Google, a MAGE faz a otimização e gestão?',
        answer:
          'Sim. A maioria dos perfis já existentes está subaproveitada — com categoria genérica, serviços vazios e sem atualizações. Assumimos a otimização e a gestão contínua preservando todo o histórico e as avaliações já conquistadas.',
      },
      {
        question: 'Por que não basta apenas criar o perfil e deixar parado?',
        answer:
          'O algoritmo local do Google prioriza empresas ativas e confiáveis. Perfis sem atualizações, fotos novas ou respostas a avaliações perdem relevância rapidamente para concorrentes que mantêm o perfil gerenciado mês a mês.',
      },
      {
        question: 'Como acompanho o retorno do Perfil no Google e do SEO/GEO/AEO?',
        answer:
          'Entregamos comparativos transparentes de antes e depois com visualizações no Google e Maps, pesquisas realizadas, cliques no site e WhatsApp (via UTM/GA4), ligações, rotas e evolução de posicionamento orgânico.',
      },
      {
        question: 'A MAGE ajuda caso o perfil esteja sem verificação ou precisando de adequação?',
        answer:
          'Sim. Orientamos no processo de verificação oficial e adequação às diretrizes de nome, categorias, endereço e documentação exigidas pelo Google para manter seu perfil seguro e ativo.',
      },
    ],
    relatedProjectsHref: '/projetos/perfil-google',
    relatedProjectsLabel: 'Ver cases e prints de Perfis no Google',
    contactType: 'web',
    whatsappText: 'Olá! Quero saber mais sobre Gestão de Perfil da Empresa no Google, SEO, GEO e AEO.',
  },
  {
    slug: 'comercial-e-automacao',
    badge: 'Comercial, CRM & Agentes de IA',
    accent: 'cyan',
    title: 'Estruturação Comercial, Automação e Agentes de IA para Vendas',
    metaTitle: 'Comercial, Automação de Vendas, CRM e Agentes de IA no WhatsApp',
    metaDescription:
      'Estruturamos funis de vendas, CRM, automação comercial e Agentes de IA para atendimento e qualificação no WhatsApp para sua empresa vender com previsibilidade.',
    directAnswer:
      'A frente de Comercial & Automação da MAGE Comunicação conecta o marketing ao fechamento de vendas: implantamos CRM, organizamos funis comerciais, criamos automações e desenvolvemos Agentes de IA para atendimento e qualificação no WhatsApp, Telegram e outros canais — reduzindo o tempo de resposta e aumentando a conversão de leads.',
    deliverables: [
      'Estratégia de vendas e desenho de funis digitais de conversão',
      'Implantação e organização de CRM e pipelines comerciais',
      'Automação comercial e integrações entre site, WhatsApp e planilhas/CRM',
      'Agentes de IA para atendimento, triagem e qualificação de leads 24h',
      'Canais de comunicação integrados com IA (WhatsApp, Telegram e mais)',
      'Otimização de processos e treinamento prático de equipe comercial',
    ],
    sections: [
      {
        question: 'Por que gerar leads não basta sem um processo comercial e automação?',
        paragraphs: [
          'Muitas empresas investem em anúncios, redes sociais e Google, mas perdem vendas no atendimento: demoram horas para responder no WhatsApp, esquecem de fazer follow-up e não sabem em qual etapa cada oportunidade parou.',
          'Ao estruturar CRM, cadências de acompanhamento e automações inteligentes, cada contato que chega pelo site, Google ou redes sociais é atendido em segundos, registrado automaticamente e conduzido até o agendamento ou fechamento.',
        ],
      },
      {
        question: 'Como funcionam os Agentes de IA para atendimento e vendas da MAGE?',
        paragraphs: [
          'Desenvolvemos agentes de inteligência artificial treinados especificamente com o tom de voz, serviços, regras e perguntas frequentes da sua empresa — nada de robôs engessados de "digite 1 ou 2".',
          'O agente responde clientes 24 horas por dia no WhatsApp ou Telegram, tira dúvidas iniciais, qualifica o perfil do interessado e transfere o lead pronto (com resumo da conversa) para o seu time comercial ou agenda diretamente a reunião.',
        ],
      },
      {
        question: 'A MAGE ajuda a implantar CRM e treinar minha equipe comercial?',
        paragraphs: [
          'Sim. Ferramenta sem processo vira apenas mais uma tela abandonada. Mapeamos o seu funil real de vendas, configuramos as etapas no CRM de forma simples e objetiva e treinamos a equipe para usar o processo no dia a dia com clareza de metas e indicadores.',
        ],
      },
      {
        question: 'Como a automação comercial se integra ao restante do ecossistema MAGE?',
        paragraphs: [
          'Conectamos os formulários do seu site, cliques vindos do Google Meu Negócio e leads das redes sociais diretamente ao seu CRM e aos fluxos de atendimento automatizado. Assim você tem visão completa de ponta a ponta — da primeira busca até a venda concluída.',
        ],
      },
    ],
    faqs: [
      {
        question: 'O Agente de IA substitui minha equipe humana ou trabalha junto com ela?',
        answer:
          'Ele trabalha junto com a sua equipe: assume o atendimento imediato 24h, responde dúvidas repetitivas e faz a triagem inicial, liberando seus vendedores ou secretárias para focarem em negociações e atendimentos mais qualificados.',
      },
      {
        question: 'Empresas pequenas ou profissionais liberais podem usar CRM e automação?',
        answer:
          'Sim. Inclusive quem opera com equipe enxuta é quem mais ganha tempo com automação comercial, porque evita perder mensagens fora do horário comercial e organiza todos os interessados sem depender de memória ou conversas perdidas no WhatsApp.',
      },
      {
        question: 'Quais canais podem ser integrados com automação e IA?',
        answer:
          'Integramos WhatsApp, Telegram, formulários do site, landing pages, planilhas, Google Calendar e principais plataformas de CRM via APIs e webhooks sob medida para a sua operação.',
      },
      {
        question: 'Como começar a estruturar a parte comercial e de automação na MAGE?',
        answer:
          'O primeiro passo é um diagnóstico estratégico onde mapeamos como seus leads chegam hoje, onde estão os gargalos de atendimento e qual combinação de processo, CRM e automação trará retorno mais rápido.',
      },
    ],
    relatedProjectsHref: '/projetos',
    relatedProjectsLabel: 'Conhecer projetos e cases da MAGE',
    contactType: 'commercial',
    whatsappText: 'Olá! Gostaria de saber mais sobre Comercial, Automação e Agentes de IA da MAGE.',
  },
];

export function getServiceAeoBySlug(slug: string): ServiceAeoData | undefined {
  return SERVICE_AEO_PAGES.find((s) => s.slug === slug);
}
