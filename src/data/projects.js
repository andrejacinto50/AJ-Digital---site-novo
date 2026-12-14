import {
  CloudOff,
  Code2,
  DatabaseBackup,
  History,
  ImageDown,
  Lock,
  ServerOff,
  Share2,
  Users,
  Zap
} from 'lucide-react';

export const projects = [
  {
    slug: 'gcr-guia-turistico',
    title: 'GCR Guia Turístico',
    category: 'Turismo',
    // 'modelo' = demonstracao criada pela AJ Digital; 'cliente' = projeto real publicado.
    kind: 'cliente',
    // Dados que so existem em projeto de cliente — o detalhe usa para o bloco de contexto.
    client: 'GCR Guia Turístico',
    clientLocation: 'Governador Celso Ramos, SC',
    // Abertura do destaque no portfolio — a historia completa fica no detalhe.
    clientLead:
      'Empresa de turismo receptivo de Governador Celso Ramos, com Cadastur e mais de 16 anos ' +
      'divulgando os atrativos da cidade.',
    image: '/gcr.webp',
    link: 'https://gcrguiaturistico.com.br/',
    searchTitle: 'Site para empresa de turismo com passeios e reserva pelo WhatsApp',

    searchDescription:
      'Projeto de cliente no ar: site de turismo receptivo com página para cada passeio, ' +
      'datas disponíveis, recomendação personalizada e reserva direto no WhatsApp.',

    related: [],

    /**
     * Painel proprio entregue junto com o site. E o que separa um site bonito de
     * um sistema: quem usa publica sozinho e fica registrado quem mudou o que.
     */
    admin: {
      title: 'Um painel próprio, com nove telas e mais de setenta campos',

      intro:
        'O site não é administrado por mim — é administrado pela equipe da GCR, em um painel ' +
        'desenvolvido junto com ele. O que é salvo aparece no site na hora, sem etapa de ' +
        'publicação e sem precisar acionar a agência. Entre as telas:',

      telas: [
        ['Passeios', 'Cadastro de cada passeio: estilo, duração, descrição e imagens.'],
        ['Roteiros', 'O roteiro de cada passeio, montado etapa por etapa.'],
        ['Galeria', 'As fotos do site, organizadas por categoria.'],
        ['Agenda', 'Dias bloqueados e dias lotados — o visitante só escolhe data que existe.'],
        ['Monte sua experiência', 'As opções do recomendador que leva o visitante ao WhatsApp.'],
        ['Contato e configurações', 'Dados de contato e informações gerais usadas no site inteiro.']
      ],

      recursos: [
        [
          Users,
          'Login individual',
          'Cada pessoa entra com o próprio acesso, e dá para controlar quem continua ativo.'
        ],
        [
          History,
          'Histórico de alterações',
          'Toda mudança fica registrada com autor e data. Dá para saber quem alterou o quê, e quando.'
        ],
        [
          ImageDown,
          'Fotos otimizadas no envio',
          'A imagem é convertida para um formato leve e redimensionada automaticamente, sem perder qualidade.'
        ],
        [
          Zap,
          'No ar na hora',
          'O que é salvo aparece no site imediatamente — sem fila de publicação e sem depender do desenvolvedor.'
        ]
      ]
    },

    /**
     * Numeros medidos no site publico do cliente em 13/12/2026. Nada aqui vem
     * do painel nem do contrato: e tudo conferivel abrindo gcrguiaturistico.com.br.
     */
    numeros: [
      ['6', 'passeios com página própria'],
      ['393', 'fotos publicadas na galeria'],
      ['9', 'telas no painel administrativo'],
      ['70+', 'campos editáveis pela equipe']
    ],

    /** Telas do projeto. A clausula 19 do contrato autoriza capturas de tela. */
    telas: [
      ['/gcr.webp', 'Página inicial do site da GCR Guia Turístico'],
      ['/gcr-passeios.webp', 'Página de passeios, com um card para cada experiência'],
      ['/gcr-galeria.webp', 'Galeria de fotos organizada por categoria']
    ],

    /**
     * O que separa um projeto sob medida de um site montado em plataforma.
     * Cada ponto e uma decisao de arquitetura com consequencia pratica para o cliente.
     */
    engenharia: {
      title: 'Por que esse site não é um tema comprado',

      intro:
        'Nada aqui veio de WordPress, tema pronto ou construtor de páginas. O projeto foi escrito ' +
        'para a GCR, e isso tem consequência prática no dia a dia:',

      pontos: [
        [
          Code2,
          'Escrito do zero',
          'Sem tema comprado e sem plugin de terceiro. Nenhuma licença para renovar, nenhum plugin para atualizar e nenhuma brecha herdada de código que não é nosso.'
        ],
        [
          ServerOff,
          'Sem servidor para manter',
          'O site fica em CDN global e o banco é gerenciado. Não existe máquina para reiniciar, atualizar ou cair de madrugada.'
        ],
        [
          DatabaseBackup,
          'Backup diário automático',
          'Todo dia, conteúdo e imagens são exportados e versionados. Dá para voltar o site a como ele estava em qualquer dia anterior.'
        ],
        [
          Share2,
          'Link que abre certo no WhatsApp',
          'As páginas são pré-renderizadas na publicação, então cada passeio tem título, descrição e imagem próprios ao ser compartilhado — e o Google lê a página inteira.'
        ],
        [
          Lock,
          'Dados do painel protegidos',
          'As tabelas administrativas não são acessíveis pela chave pública do site. Quem abre o site não alcança o que está por trás do painel.'
        ],
        [
          CloudOff,
          'Site de pé mesmo se o banco cair',
          'O projeto guarda um retrato do conteúdo publicado. Se o banco ficar indisponível, o site continua no ar com esse retrato em vez de quebrar.'
        ]
      ]
    },

    faq: [
      {
        question: 'Esse é um projeto real ou um modelo?',
        answer:
          'Real. A GCR Guia Turístico é uma empresa de Governador Celso Ramos, com Cadastur e ' +
          'mais de 16 anos de atuação, e o site está no ar no domínio próprio dela. Pode abrir e ' +
          'navegar — é o site que os visitantes da cidade usam.'
      },
      {
        question: 'O cliente consegue atualizar o site sozinho?',
        answer:
          'Sozinho e sem me avisar. Junto com o site foi desenvolvido um painel próprio, com nove ' +
          'telas e mais de setenta campos editáveis: passeios, roteiros, galeria, agenda de dias ' +
          'bloqueados e lotados, recomendador e dados da empresa.\n\n' +
          'O acesso é por login individual, toda alteração fica registrada com autor e data, e o ' +
          'que é salvo aparece no site na hora — sem etapa de publicação.'
      },
      {
        question: 'Como funciona a recomendação de passeio?',
        answer:
          'O visitante escolhe o estilo do passeio, informa a quantidade de pessoas e, nos ' +
          'passeios conduzidos pela GCR, uma data disponível. O site monta a sugestão e abre o ' +
          'WhatsApp com a mensagem já preenchida — o atendimento começa sabendo o que a pessoa quer.'
      },
      {
        question: 'Esse site é WordPress?',
        answer:
          'Não. Foi escrito do zero em React, com banco PostgreSQL e hospedagem em CDN global. ' +
          'Não existe tema comprado, plugin de terceiro nem licença para renovar — e, por ' +
          'consequência, nenhuma atualização de plugin para fazer e nenhuma brecha herdada.'
      },
      {
        question: 'Dá para fazer algo parecido para outro segmento?',
        answer:
          'Dá. A estrutura — página para cada serviço, disponibilidade, recomendação e contato com ' +
          'mensagem pronta — serve para qualquer negócio que vende experiência ou serviço com ' +
          'agenda. Muda o conteúdo, não a engenharia.'
      }
    ],
    gradient: 'gold',
    featured: true,

    description:
      'Site de turismo receptivo com página para cada passeio, datas disponíveis, recomendação personalizada e reserva pelo WhatsApp — mais um painel próprio de nove telas para a equipe tocar o conteúdo sozinha.',

    longDescription:
      'A GCR Guia Turístico é uma empresa de Governador Celso Ramos, em Santa Catarina, com Cadastur e mais de 16 anos divulgando os atrativos da cidade. O projeto tirou a operação do perfil de rede social e colocou tudo em endereço próprio: página para cada passeio, galeria, história da empresa, avaliações reais do Google e um caminho curto até a reserva no WhatsApp. Junto com o site foi desenvolvido um painel próprio, com nove telas e mais de setenta campos editáveis, para a equipe manter passeios, roteiros, galeria e agenda em dia sem depender do desenvolvedor.',

    objective:
      'Transformar o interesse de quem pesquisa a cidade em reserva, sem o visitante precisar perguntar o básico no WhatsApp.',

    positioning:
      'Projeto de cliente, no ar em domínio próprio. Serve de referência para empresas de turismo, passeios e experiências que hoje atendem só pelo Instagram.',

    highlights: [
      // Os tres primeiros aparecem no card do portfolio — painel na frente, que e o que diferencia.
      'Projeto de cliente no ar',
      'Painel próprio com 9 telas',
      'Recomendação personalizada',
      'Página para cada passeio'
    ],

    features: [
      'Site multipágina com domínio próprio',
      'Página individual para cada passeio',
      'Duração, estilo e detalhes de cada experiência',
      'Datas disponíveis nos passeios conduzidos pela empresa',
      'Recomendação personalizada por estilo de passeio',
      'Quantidade de pessoas considerada na sugestão',
      'Mensagem de WhatsApp preenchida com o passeio escolhido',
      'Galeria de fotos da cidade e dos passeios',
      'Avaliações reais do Google em destaque',
      'Página sobre a empresa, com Cadastur e credenciamento',
      'Página de contato com WhatsApp, e-mail e Instagram',
      'Painel próprio com nove telas e mais de setenta campos editáveis',
      'Login individual, com controle de quem continua ativo',
      'Histórico de alterações com autor e data',
      'Fotos otimizadas e redimensionadas automaticamente no envio',
      'Alteração salva aparece no site na hora, sem etapa de publicação',
      'Estrutura mobile first, para quem pesquisa no celular',
      'SEO preparado para buscas pela cidade e pelos passeios'
    ],

    benefits: [
      'Endereço próprio no lugar de depender só do Instagram',
      'Visitante chega no WhatsApp já sabendo o que quer',
      'Menos pergunta repetida no atendimento',
      'Credenciamento e legalidade visíveis logo de cara',
      'Avaliações reais reforçando a confiança',
      'Passeios apresentados com o valor que têm',
      'Equipe publica passeio, foto e data sem depender de ninguém',
      'Presença encontrável no Google pela cidade',
      'Experiência boa no celular, onde o turista pesquisa',
      'Base pronta para crescer com novos passeios'
    ],

    idealFor: [
      'Guias de turismo',
      'Agências de turismo receptivo',
      'Passeios de barco e lancha',
      'Trilhas e ecoturismo',
      'Esportes de aventura',
      'Pousadas e hospedagem',
      'Experiências com agenda e disponibilidade'
    ],

    sections: [
      'Início',
      'Passeios',
      'Página de cada passeio',
      'Sobre',
      'Galeria',
      'Contato',
      'Painel administrativo'
    ],

    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'PostgreSQL',
      'Supabase',
      'Autenticação e permissões',
      'Armazenamento de imagens',
      'CDN global',
      'HTTPS automático',
      'Páginas pré-renderizadas',
      'Backup diário',
      'Mobile First',
      'Domínio próprio'
    ],

    mobileExperience:
      'O turista pesquisa a cidade no celular, quase sempre já viajando. O site foi construído para esse cenário: carrega rápido, apresenta o passeio em poucas telas e leva ao WhatsApp com a mensagem pronta.',

    appPossibility:
      'A estrutura permite evoluir para reserva com pagamento online, área do cliente ou aplicativo, conforme a empresa quiser avançar.',

    result:
      'A GCR Guia Turístico passou a ter endereço próprio, com os passeios apresentados em detalhe e um caminho direto até a reserva no WhatsApp.',

    ctaText: 'Quero um projeto como esse',
    ctaMessage:
      'Olá, vi o projeto da GCR Guia Turístico no site da AJ Digital e quero algo nesse nível para a minha empresa.'
  },

  {
    slug: 'loja-premium-whatsapp',
    title: 'Loja Premium WhatsApp',
    category: 'Lojas',
    // 'modelo' = demonstracao criada pela AJ Digital; 'cliente' = projeto real publicado.
    kind: 'modelo',
    /**
     * Fora do ar temporariamente: o Supabase da demonstracao foi desligado para
     * liberar slot. Para trazer de volta, apague esta linha - o conteudo abaixo
     * continua inteiro e o projeto volta a aparecer sozinho em todas as paginas.
     */
    oculto: true,
    image: '/lojapremium.webp',
    link: 'https://lojapremium.netlify.app/',
    searchTitle: 'Site para loja com catálogo e pedidos pelo WhatsApp',

    searchDescription:
      'Modelo de site para lojas que querem vender pelo WhatsApp sem montar um e-commerce: catálogo organizado, página de produto, painel para cadastrar os itens e pedido direto na conversa.',

    related: ['monarch-store'],

    faq: [
      {
        question: 'Qual a diferença para uma loja virtual completa?',
        answer:
          'Aqui o cliente escolhe o produto e o pedido vai para o WhatsApp — não existe carrinho nem pagamento no site. Se você precisa receber o pagamento online, o caminho é o e-commerce.'
      },
      {
        question: 'Eu mesmo consigo cadastrar os produtos?',
        answer:
          'Sim. O modelo prevê painel administrativo para produtos, categorias, banners e para ativar ou desativar um item, sem depender de mim para cada alteração.'
      },
      {
        question: 'Serve para quem hoje vende só pelo Instagram?',
        answer:
          'É exatamente o caso. O catálogo organizado substitui o "chama no direct" e o print da tabela de preço, e o cliente chega na conversa já sabendo o que quer.'
      },
      {
        question: 'Tem limite de produtos?',
        answer:
          'Não há um limite fixo. O que muda com um catálogo grande é a organização — categorias e busca — e isso a gente define no início do projeto.'
      }
    ],
    gradient: 'gold',
    featured: true,

    description:
      'Site para lojas que querem vender pelo WhatsApp sem montar um e-commerce completo: catálogo organizado, página de produto e pedido direto na conversa.',

    longDescription:
      'A Loja Premium WhatsApp foi criada para empresas que querem vender online sem precisar começar com um e-commerce complexo. O cliente acessa o catálogo, visualiza produtos, categorias, detalhes, preços e chama diretamente no WhatsApp para finalizar a compra. É uma solução com ótimo custo-benefício para lojas que querem sair do improviso e apresentar seus produtos com mais profissionalismo.',

    objective:
      'Transformar o WhatsApp em um canal de vendas mais organizado, profissional e confiável.',

    positioning:
      'Ideal para lojas que hoje vendem apenas pelo Instagram, status ou atendimento manual e querem ter uma vitrine digital própria.',

    highlights: [
      'Catálogo profissional',
      'Venda pelo WhatsApp',
      'Painel administrativo',
      'Baixo custo operacional'
    ],

    features: [
      'Home premium para apresentar a loja',
      'Catálogo de produtos organizado',
      'Categorias para facilitar a navegação',
      'Página individual para cada produto',
      'Fotos, descrição, preço e informações do produto',
      'Produto em promoção ou destaque',
      'Botão de compra direto pelo WhatsApp',
      'Mensagem automática com o produto escolhido',
      'Painel administrativo para cadastrar produtos',
      'Gerenciamento de categorias',
      'Gerenciamento de banners',
      'Gerenciamento de produtos ativos e inativos',
      'Estrutura mobile first',
      'Design responsivo para celular, tablet e computador',
      'Experiência parecida com aplicativo no celular',
      'Contato facilitado para aumentar conversas'
    ],

    benefits: [
      'Mais profissionalismo na apresentação dos produtos',
      'Mais confiança para o cliente comprar',
      'Menos dependência apenas do Instagram',
      'Organização melhor do catálogo',
      'Atendimento mais rápido pelo WhatsApp',
      'Custo menor que um e-commerce completo',
      'Mais facilidade para divulgar produtos',
      'Mais chances de transformar visitantes em conversas',
      'Presença digital própria para a loja',
      'Experiência melhor para clientes que acessam pelo celular'
    ],

    idealFor: [
      'Lojas de roupas',
      'Lojas de calçados',
      'Lojas de acessórios',
      'Lojas de cosméticos',
      'Lojas de presentes',
      'Comércios locais',
      'Empresas que vendem pelo WhatsApp',
      'Negócios que querem começar no digital'
    ],

    sections: [
      'Home',
      'Catálogo',
      'Categorias',
      'Página de produto',
      'Sobre',
      'Contato',
      'Painel administrativo'
    ],

    technologies: [
      'React',
      'JavaScript',
      'CSS Premium',
      'Supabase',
      'WhatsApp',
      'Mobile First',
      'Responsivo'
    ],

    mobileExperience:
      'O projeto foi pensado primeiro para o celular. A navegação é rápida, visual e objetiva, fazendo o cliente encontrar produtos e chamar no WhatsApp com poucos cliques.',

    appPossibility:
      'Esse modelo pode evoluir para uma solução ainda mais avançada, incluindo aplicativo Android e iOS, caso a empresa queira uma presença digital mais completa.',

    result:
      'Uma loja com aparência profissional, catálogo organizado e estrutura pronta para transformar visitantes em atendimentos pelo WhatsApp.',

    ctaText: 'Quero uma loja nesse nível',
    ctaMessage:
      'Olá, vi o projeto Loja Premium WhatsApp da AJ Digital e quero entender como uma loja nesse estilo pode ajudar minha empresa.'
  },

  {
    slug: 'academia-premium',
    title: 'Academia Premium',
    category: 'Academias',
    // 'modelo' = demonstracao criada pela AJ Digital; 'cliente' = projeto real publicado.
    kind: 'modelo',
    image: '/academia.webp',
    link: 'https://academiapremium.netlify.app/',
    searchTitle: 'Site para academia com planos e modalidades',

    searchDescription:
      'Modelo de site para academias e estúdios apresentarem planos, modalidades, estrutura e horários, com contato direto para quem está decidindo onde treinar.',

    related: [],

    faq: [
      {
        question: 'Dá para mostrar o valor dos planos no site?',
        answer:
          'Dá, e costuma melhorar a qualidade do contato: quem chama já sabe o preço. Se preferir não expor, dá para trabalhar com "a partir de" ou só com o benefício.'
      },
      {
        question: 'É possível vender o plano online?',
        answer:
          'Neste modelo, não. Venda com pagamento é uma loja virtual ou integração com o sistema de gestão da academia — projeto diferente, que também desenvolvo.'
      },
      {
        question: 'Consigo trocar horários e modalidades sozinho?',
        answer:
          'Com painel administrativo, sim. É um adicional que a gente combina no início, conforme a frequência com que essas informações mudam.'
      },
      {
        question: 'Serve para estúdio pequeno ou personal trainer?',
        answer:
          'Serve. Muda a quantidade de seções e o tom das fotos, não a estrutura do site.'
      }
    ],
    gradient: 'gold',

    description:
      'Site para academias e estúdios apresentarem planos, modalidades, estrutura e horários — com contato direto para quem está decidindo onde treinar.',

    longDescription:
      'O modelo Academia Premium foi desenvolvido para academias, centros de treinamento e espaços fitness que querem se posicionar com mais autoridade. O projeto apresenta a estrutura, modalidades, planos, diferenciais, resultados e contato pelo WhatsApp em uma experiência visual forte, moderna e totalmente responsiva.',

    objective:
      'Aumentar a percepção de valor da academia e transformar visitantes em novos alunos.',

    positioning:
      'Ideal para academias que querem sair de uma presença digital simples e apresentar uma estrutura mais profissional para quem está pesquisando onde treinar.',

    highlights: [
      'Planos e modalidades',
      'CTA para WhatsApp',
      'Visual esportivo premium',
      'Mobile First'
    ],

    features: [
      'Hero de impacto com chamada para matrícula',
      'Apresentação da academia',
      'Seção de modalidades e treinos',
      'Blocos de benefícios para novos alunos',
      'Apresentação de planos',
      'Destaque para estrutura e equipamentos',
      'Galeria visual premium',
      'Depoimentos e resultados',
      'Chamada direta para WhatsApp',
      'Animações modernas',
      'Layout responsivo',
      'Experiência mobile parecida com aplicativo',
      'Seções pensadas para gerar desejo',
      'Visual forte para transmitir energia e autoridade'
    ],

    benefits: [
      'Mais autoridade para a academia',
      'Mais confiança para novos alunos',
      'Apresentação profissional dos planos',
      'Valorização da estrutura física',
      'Facilidade para o aluno chamar no WhatsApp',
      'Diferenciação em relação a academias comuns',
      'Melhor experiência para quem acessa pelo celular',
      'Mais força para campanhas e anúncios',
      'Presença digital além das redes sociais',
      'Maior percepção de valor da marca'
    ],

    idealFor: [
      'Academias',
      'Estúdios de personal',
      'Box de cross training',
      'Centros de treinamento',
      'Espaços fitness',
      'Academias de bairro',
      'Projetos de musculação e funcional'
    ],

    sections: [
      'Home',
      'Benefícios',
      'Modalidades',
      'Planos',
      'Estrutura',
      'Resultados',
      'Depoimentos',
      'Contato'
    ],

    technologies: [
      'React',
      'JavaScript',
      'CSS Premium',
      'Mobile First',
      'WhatsApp',
      'Animações',
      'Responsivo'
    ],

    mobileExperience:
      'No celular, o projeto entrega uma experiência fluida, moderna e visualmente forte, facilitando a visualização de planos, estrutura e contato pelo WhatsApp.',

    appPossibility:
      'Para academias que desejam evoluir ainda mais, o projeto pode futuramente se transformar em aplicativo Android e iOS, com uma solução mais avançada.',

    result:
      'Uma presença digital forte para aumentar a confiança, valorizar a academia e gerar mais contatos de alunos interessados.',

    ctaText: 'Quero um site para minha academia',
    ctaMessage:
      'Olá, vi o projeto Academia Premium da AJ Digital e quero um site nesse nível para minha academia.'
  },

  {
    slug: 'barbearia-monarch',
    title: 'Barbearia Monarch',
    category: 'Barbearias',
    // 'modelo' = demonstracao criada pela AJ Digital; 'cliente' = projeto real publicado.
    kind: 'modelo',
    image: '/barbearia.webp',
    link: 'https://barbeariamonarch.netlify.app/',
    searchTitle: 'Site para barbearia com agendamento pelo WhatsApp',

    searchDescription:
      'Modelo de site de uma página para barbearias: serviços, ambiente, galeria e um caminho curto do visitante até o agendamento pelo WhatsApp.',

    related: ['barbearia-premium-multipagina'],

    faq: [
      {
        question: 'O cliente consegue agendar pelo site?',
        answer:
          'O modelo leva o cliente ao WhatsApp com a mensagem pronta. Se você quiser agenda de verdade — horários, profissional e confirmação automática — isso é um sistema de agendamento, que desenvolvo como projeto à parte.'
      },
      {
        question: 'Qual a diferença para o modelo multipágina?',
        answer:
          'Este é uma página só, direto ao ponto. O multipágina tem páginas separadas para equipe, serviços e galeria, e compensa quando há mais coisa para apresentar.'
      },
      {
        question: 'Funciona para barbearia com mais de um profissional?',
        answer:
          'Funciona. Mas se cada barbeiro tem a própria agenda, o WhatsApp começa a atrapalhar em vez de ajudar — aí o sistema de agendamento passa a fazer sentido.'
      },
      {
        question: 'Preciso de fotos profissionais?',
        answer:
          'Ajuda bastante: a galeria é o que mais impressiona nesse segmento. Foto de celular com boa luz resolve no começo, e dá para trocar depois.'
      }
    ],
    gradient: 'dark',

    description:
      'Site de uma página para barbearias: serviços, ambiente, galeria e um caminho curto do visitante até o agendamento pelo WhatsApp.',

    longDescription:
      'A Barbearia Monarch foi criada para barbearias que querem transmitir sofisticação, confiança e profissionalismo. O modelo apresenta serviços, diferenciais, ambiente, galeria e chamada direta para agendamento pelo WhatsApp, criando uma percepção mais premium para o cliente antes mesmo da visita.',

    objective:
      'Valorizar a barbearia, destacar os serviços e facilitar o agendamento de novos clientes.',

    positioning:
      'Ideal para barbearias que querem deixar de parecer apenas mais uma opção e passar a ser percebidas como uma marca forte e profissional.',

    highlights: [
      'Serviços destacados',
      'Agendamento rápido',
      'Galeria premium',
      'Alta credibilidade'
    ],

    features: [
      'Hero elegante e sofisticado',
      'Apresentação da barbearia',
      'Serviços com destaque visual',
      'Chamada para agendamento',
      'Galeria de cortes e ambiente',
      'Blocos de diferenciais',
      'Seção de experiência premium',
      'Contato direto pelo WhatsApp',
      'Visual masculino e moderno',
      'Animações suaves',
      'Layout responsivo',
      'Navegação rápida pelo celular',
      'Estrutura objetiva para conversão',
      'Design focado em credibilidade'
    ],

    benefits: [
      'Mais confiança para novos clientes',
      'Serviços apresentados com mais valor',
      'Mais facilidade para agendar pelo WhatsApp',
      'Visual profissional para fortalecer a marca',
      'Diferenciação no mercado local',
      'Mais autoridade para a barbearia',
      'Experiência melhor que apenas perfil no Instagram',
      'Apresentação premium do ambiente',
      'Mais chances de converter visitantes em agendamentos',
      'Presença digital elegante e moderna'
    ],

    idealFor: [
      'Barbearias',
      'Barbeiros autônomos',
      'Salões masculinos',
      'Espaços premium de estética masculina',
      'Barbearias que usam agendamento pelo WhatsApp',
      'Barbearias que querem fortalecer a marca'
    ],

    sections: [
      'Home',
      'Sobre',
      'Serviços',
      'Diferenciais',
      'Galeria',
      'Agendamento',
      'Contato'
    ],

    technologies: [
      'React',
      'JavaScript',
      'CSS Premium',
      'Responsive Design',
      'WhatsApp',
      'Animações',
      'Mobile First'
    ],

    mobileExperience:
      'O cliente consegue conhecer os serviços, ver o visual da barbearia e agendar pelo WhatsApp diretamente pelo celular.',

    appPossibility:
      'O projeto pode evoluir para uma solução mais avançada ou aplicativo, caso a barbearia queira fortalecer agendamento, fidelização e presença digital.',

    result:
      'Uma barbearia com presença digital elegante, profissional e preparada para gerar mais agendamentos.',

    ctaText: 'Quero um site para minha barbearia',
    ctaMessage:
      'Olá, vi o projeto Barbearia Monarch da AJ Digital e quero um site nesse estilo para minha barbearia.'
  },

  {
    slug: 'restaurante-multipage',
    title: 'Restaurante Multipage',
    category: 'Restaurantes',
    // 'modelo' = demonstracao criada pela AJ Digital; 'cliente' = projeto real publicado.
    kind: 'modelo',
    image: '/restaurante.webp',
    link: 'https://restaurantemultipage.netlify.app/',
    searchTitle: 'Site para restaurante com cardápio digital',

    searchDescription:
      'Modelo de site para restaurantes apresentarem cardápio, ambiente e história, com reserva e contato pelo WhatsApp e um cardápio que se atualiza sem reimprimir nada.',

    related: [],

    faq: [
      {
        question: 'O cardápio é um PDF?',
        answer:
          'Não. É uma página que abre rápido no celular e pode ser atualizada quando o preço muda. PDF no celular obriga a pessoa a dar zoom e costuma afastar cliente.'
      },
      {
        question: 'Dá para receber pedido de delivery pelo site?',
        answer:
          'Este modelo direciona para o WhatsApp. Pedido com carrinho e pagamento é outra estrutura, mais próxima de uma loja virtual.'
      },
      {
        question: 'Consigo trocar o preço de um prato sozinho?',
        answer:
          'Com painel administrativo, sim. Sem ele, alterações pontuais entram no Programa de Acompanhamento dos primeiros meses.'
      },
      {
        question: 'Dá para usar QR Code na mesa?',
        answer:
          'Dá. O cardápio tem endereço próprio, então o QR Code aponta direto para ele — e continua funcionando mesmo quando você atualiza os pratos.'
      }
    ],
    gradient: 'dark',

    description:
      'Site para restaurantes apresentarem cardápio, ambiente e história, com reserva e contato pelo WhatsApp — e um cardápio que se atualiza sem reimprimir nada.',

    longDescription:
      'O Restaurante Multipage foi desenvolvido para negócios gastronômicos que querem uma apresentação digital completa. O projeto mostra cardápio, pratos, ambiente, história, diferenciais e canais de contato em múltiplas páginas, criando desejo e facilitando reservas ou pedidos pelo WhatsApp.',

    objective:
      'Criar uma presença digital completa para restaurantes que querem se destacar e gerar mais contatos.',

    positioning:
      'Ideal para restaurantes que querem apresentar melhor o ambiente, o cardápio e a experiência que oferecem aos clientes.',

    highlights: [
      'Cardápio digital',
      'Reservas via WhatsApp',
      'Múltiplas páginas',
      'Visual gastronômico premium'
    ],

    features: [
      'Home com visual gastronômico premium',
      'Página sobre o restaurante',
      'Cardápio digital organizado',
      'Destaque para pratos principais',
      'Galeria de pratos e ambiente',
      'Seção de diferenciais',
      'Chamada para reservas',
      'Botão para pedidos pelo WhatsApp',
      'Múltiplas páginas',
      'Layout responsivo',
      'Experiência mobile fluida',
      'Visual pensado para gerar desejo',
      'Estrutura ideal para tráfego pago',
      'Apresentação profissional da marca'
    ],

    benefits: [
      'Apresentação mais profissional do restaurante',
      'Mais valorização dos pratos e do ambiente',
      'Mais facilidade para reservas e pedidos',
      'Mais confiança para novos clientes',
      'Presença digital além do Instagram',
      'Cardápio mais organizado',
      'Melhor experiência no celular',
      'Mais autoridade para o restaurante',
      'Ideal para divulgação em anúncios',
      'Mais chances de transformar visitas em contatos'
    ],

    idealFor: [
      'Restaurantes',
      'Pizzarias',
      'Hamburguerias',
      'Cafeterias',
      'Bistrôs',
      'Lanchonetes premium',
      'Deliverys',
      'Negócios gastronômicos locais'
    ],

    sections: [
      'Home',
      'Sobre',
      'Cardápio',
      'Galeria',
      'Reservas',
      'Contato',
      'Localização'
    ],

    technologies: [
      'React',
      'JavaScript',
      'CSS Premium',
      'Multipage',
      'WhatsApp',
      'Mobile First',
      'Responsivo'
    ],

    mobileExperience:
      'O cliente acessa pelo celular, conhece o ambiente, vê o cardápio e chama no WhatsApp com facilidade.',

    appPossibility:
      'Restaurantes que desejam ir além podem evoluir o projeto para aplicativo Android e iOS em uma solução personalizada.',

    result:
      'Um restaurante com presença digital mais completa, visual profissional e estrutura preparada para gerar reservas e pedidos.',

    ctaText: 'Quero um site para meu restaurante',
    ctaMessage:
      'Olá, vi o projeto Restaurante Multipage da AJ Digital e quero entender como um site nesse estilo pode ajudar meu restaurante.'
  },

  {
    slug: 'monarch-store',
    title: 'Monarch Store Ecommerce',
    category: 'E-commerce',
    // 'modelo' = demonstracao criada pela AJ Digital; 'cliente' = projeto real publicado.
    kind: 'modelo',
    image: '/loja.webp',
    link: 'https://monarchstore.netlify.app/',
    searchTitle: 'Loja virtual completa com carrinho e página de produto',

    searchDescription:
      'Modelo de loja virtual para marcas que querem vender online de ponta a ponta: carrinho, página de produto, pedidos e uma experiência de compra profissional.',

    related: ['loja-premium-whatsapp'],

    faq: [
      {
        question: 'Qual a diferença para o catálogo com WhatsApp?',
        answer:
          'Aqui existe carrinho e fluxo de compra dentro do site. No catálogo, o pedido termina na conversa. A loja virtual dá mais autonomia ao cliente e exige mais configuração de sua parte.'
      },
      {
        question: 'Aceita pagamento online?',
        answer:
          'A estrutura é preparada para integrar meio de pagamento. A escolha do provedor e as taxas ficam com você; a integração é comigo.'
      },
      {
        question: 'Preciso ter um catálogo grande?',
        answer:
          'Não. Funciona com poucos produtos. O que define a escolha é como você quer vender, não o tamanho do estoque.'
      },
      {
        question: 'Dá para começar no catálogo e migrar depois?',
        answer:
          'Dá, e é o caminho mais comum: começa vendendo pelo WhatsApp e migra quando o volume de pedidos justifica a loja completa.'
      }
    ],
    gradient: 'gold',

    description:
      'Loja virtual para marcas que querem vender online de ponta a ponta: carrinho, página de produto, pedidos e uma experiência de compra profissional.',

    longDescription:
      'A Monarch Store é um modelo de e-commerce premium criado para marcas que desejam vender online com uma estrutura mais completa. O projeto conta com vitrine de produtos, página individual, carrinho de compras e uma experiência visual moderna, transmitindo mais valor para a marca.',

    objective:
      'Criar uma loja virtual com aparência profissional, navegação moderna e estrutura preparada para crescimento.',

    positioning:
      'Ideal para marcas que querem construir uma loja online mais completa e fortalecer sua presença no digital.',

    highlights: [
      'Carrinho de compras',
      'Página de produto',
      'Visual premium',
      'Estrutura escalável'
    ],

    features: [
      'Home de e-commerce premium',
      'Vitrine de produtos',
      'Página individual de produto',
      'Categorias organizadas',
      'Carrinho de compras',
      'Resumo de compra',
      'Layout moderno e responsivo',
      'Design premium para valorização da marca',
      'Experiência de navegação fluida',
      'Estrutura preparada para expansão',
      'Visual profissional para produtos',
      'Base para futuras integrações',
      'Interface amigável para o cliente',
      'Experiência mobile otimizada'
    ],

    benefits: [
      'Mais profissionalismo para vender online',
      'Experiência de compra mais completa',
      'Mais organização dos produtos',
      'Percepção de marca mais forte',
      'Base para crescimento digital',
      'Mais confiança para o cliente comprar',
      'Visual mais moderno que lojas comuns',
      'Possibilidade de evolução futura',
      'Melhor apresentação dos produtos',
      'Presença digital mais robusta'
    ],

    idealFor: [
      'Marcas de roupas',
      'Lojas online',
      'Marcas autorais',
      'Empresas com produtos físicos',
      'Negócios que querem e-commerce completo',
      'Lojas que querem estrutura escalável'
    ],

    sections: [
      'Home',
      'Produtos',
      'Categorias',
      'Página de produto',
      'Carrinho',
      'Checkout visual',
      'Contato'
    ],

    technologies: [
      'React',
      'JavaScript',
      'CSS Premium',
      'E-commerce UI',
      'Responsive Design',
      'Mobile First'
    ],

    mobileExperience:
      'A interface é responsiva e pensada para o cliente navegar pelos produtos pelo celular com boa experiência.',

    appPossibility:
      'Esse tipo de projeto pode evoluir para uma solução ainda mais completa, incluindo aplicativo, sistema personalizado ou integrações de venda.',

    result:
      'Uma loja virtual com visual premium, estrutura organizada e base para uma operação online mais completa.',

    ctaText: 'Quero um e-commerce premium',
    ctaMessage:
      'Olá, vi o projeto Monarch Store Ecommerce da AJ Digital e quero entender uma loja virtual nesse nível.'
  },

  {
    slug: 'barbearia-premium-multipagina',
    title: 'Barbearia Premium Multipágina',
    category: 'Barbearias',
    // 'modelo' = demonstracao criada pela AJ Digital; 'cliente' = projeto real publicado.
    kind: 'modelo',
    image: '/barbeariapremium.webp',
    link: 'https://barbeariapremiummultipagina.netlify.app/',
    searchTitle: 'Site multipágina para barbearia com equipe e galeria',

    searchDescription:
      'Modelo com páginas separadas para barbearias que têm equipe, vários serviços e trabalho para mostrar: apresentação, serviços, galeria e contato.',

    related: ['barbearia-monarch'],

    faq: [
      {
        question: 'Quando vale mais que o site de uma página?',
        answer:
          'Quando você tem equipe, muitos serviços ou uma galeria grande. Colocar tudo isso em uma página só deixa a rolagem longa demais e o cliente desiste no meio.'
      },
      {
        question: 'Ter páginas separadas ajuda no Google?',
        answer:
          'Ajuda: cada página pode responder a uma busca diferente, como "barbearia com barboterapia" ou "corte infantil". Uma página única disputa tudo de uma vez.'
      },
      {
        question: 'Dá para começar simples e crescer depois?',
        answer:
          'Dá. Começa com o modelo de uma página e migra para o multipágina quando a barbearia tiver mais para mostrar — a estrutura por trás é a mesma.'
      },
      {
        question: 'Tem agendamento automático?',
        answer:
          'O contato vai para o WhatsApp com a mensagem pronta. Agenda com horário, profissional e confirmação automática é um sistema de agendamento, à parte.'
      }
    ],
    gradient: 'dark',

    description:
      'Site com páginas separadas para barbearias que têm equipe, vários serviços e trabalho para mostrar: apresentação, serviços, galeria e contato.',

    longDescription:
      'A Barbearia Premium Multipágina é uma versão mais completa para barbearias que querem uma presença digital robusta. O projeto apresenta páginas específicas para serviços, equipe, galeria, depoimentos, contato e diferenciais da marca, criando uma experiência muito mais completa para o cliente.',

    objective:
      'Criar uma presença digital completa para barbearias que desejam se posicionar como referência.',

    positioning:
      'Ideal para barbearias que querem sair do modelo simples e ter uma estrutura digital completa, com mais autoridade e percepção premium.',

    highlights: [
      'Múltiplas páginas',
      'Equipe e serviços',
      'Galeria profissional',
      'WhatsApp integrado'
    ],

    features: [
      'Home premium com chamada forte',
      'Página sobre a barbearia',
      'Página completa de serviços',
      'Páginas individuais para serviços',
      'Página de equipe',
      'Galeria profissional',
      'Depoimentos de clientes',
      'Contato com WhatsApp',
      'Estrutura multipágina',
      'Visual premium e moderno',
      'Animações suaves',
      'Experiência mobile avançada',
      'Seções estratégicas para conversão',
      'Apresentação completa da marca'
    ],

    benefits: [
      'Mais autoridade para a barbearia',
      'Apresentação completa da equipe e serviços',
      'Mais confiança antes do agendamento',
      'Experiência mais profissional para o cliente',
      'Diferencial competitivo no mercado local',
      'Mais valorização da marca',
      'Mais conteúdo para o cliente conhecer',
      'Estrutura mais forte para Google e divulgação',
      'Contato facilitado pelo WhatsApp',
      'Presença digital de alto nível'
    ],

    idealFor: [
      'Barbearias premium',
      'Barbearias com equipe',
      'Redes de barbearia',
      'Espaços masculinos completos',
      'Barbearias que querem autoridade',
      'Negócios que querem uma estrutura mais robusta'
    ],

    sections: [
      'Home',
      'Sobre',
      'Serviços',
      'Serviços individuais',
      'Equipe',
      'Galeria',
      'Depoimentos',
      'Contato'
    ],

    technologies: [
      'React',
      'JavaScript',
      'CSS Premium',
      'Multipage',
      'WhatsApp',
      'Mobile First',
      'Animações'
    ],

    mobileExperience:
      'Mesmo sendo multipágina, o projeto mantém navegação fluida no celular, com estrutura clara, visual premium e contato rápido.',

    appPossibility:
      'Pode evoluir para aplicativo Android e iOS em uma etapa futura, principalmente para barbearias que desejam fortalecer agendamento, fidelização e presença digital.',

    result:
      'Uma barbearia com presença digital completa, visual premium e estrutura preparada para gerar mais confiança e agendamentos.',

    ctaText: 'Quero uma barbearia multipágina',
    ctaMessage:
      'Olá, vi o projeto Barbearia Premium Multipágina da AJ Digital e quero um site completo nesse nível para minha barbearia.'
  }
];

/**
 * O que o site mostra. `projects` continua com tudo, inclusive o que esta
 * oculto, para nao perder conteudo nem quebrar busca por slug interna.
 */
export const projetosPublicados = projects.filter((project) => !project.oculto);
