import {
  ArrowRight,
  BrainCircuit,
  CalendarCheck,
  ClipboardList,
  Handshake,
  MapPin,
  MessageCircle,
  Search,
  Utensils,
  Wrench
} from 'lucide-react';

import PageTransition from '../components/PageTransition.jsx';
import Seo from '../components/Seo.jsx';
import { pageSeo } from '../data/seo.js';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Faq from '../components/Faq.jsx';
import CTA from '../components/CTA.jsx';
import { guarantees } from '../data/guarantees.js';

const WHATSAPP_VISITA =
  'https://wa.me/5548991087702?text=Olá,%20quero%20agendar%20uma%20visita%20para%20a%20AJ%20Digital%20analisar%20os%20processos%20da%20minha%20empresa.';

/**
 * Conversa ilustrativa do topo. Vai marcada como exemplo na interface: mostra o
 * tipo de pergunta que o agente resolve sozinho e onde ele passa a bola.
 */
const conversaExemplo = [
  ['cliente', 'Oi, boa noite! Tem vaga pro fim de semana que vem? Somos em 4'],
  ['agente', 'Boa noite! Para sexta a domingo tenho a suíte família, que acomoda 4. R$ 480 a diária, com café da manhã.'],
  ['cliente', 'E tem estacionamento?'],
  ['agente', 'Tem, coberto e sem custo. Quer que eu já separe essa data?'],
  ['cliente', 'Quero sim'],
  ['agente', 'Combinado. Vou passar para a equipe confirmar os dados e o pagamento, já com tudo anotado.']
];

/**
 * Exemplos por segmento da regiao. Cada um descreve um processo que hoje e
 * feito na mao — nada aqui promete integracao com sistema de terceiro.
 */
const exemplos = [
  [
    MapPin,
    'Pousada e hospedagem',
    'O agente responde disponibilidade, diária e o que está incluso a qualquer hora do dia. Quem chega de madrugada pesquisando não fica sem resposta até você acordar.'
  ],
  [
    Utensils,
    'Restaurante e delivery',
    'Cardápio, tempo de entrega e taxa respondidos na hora. O pedido chega até você já organizado, em vez de espalhado em cinco mensagens.'
  ],
  [
    Wrench,
    'Prestador de serviço',
    'O agente faz as perguntas que você sempre precisa fazer antes de orçar e te entrega a conversa pronta. Você entra já sabendo do que se trata.'
  ],
  [
    CalendarCheck,
    'Turismo e passeios',
    'Estilo do passeio, quantidade de pessoas e data desejada chegam organizados antes de a conversa começar. No projeto da GCR Guia Turístico isso já acontece por formulário; com um agente, a conversa inteira acontece no WhatsApp.'
  ]
];

/** A visita e o que diferencia a abordagem: analise antes de proposta. */
const etapas = [
  [
    '01',
    'A visita',
    'Eu vou até a sua empresa e acompanho como o trabalho acontece: quem faz o quê, por onde o cliente chega e o que é digitado duas vezes.'
  ],
  [
    '02',
    'O mapa do processo',
    'Saio de lá com a lista do que dá para automatizar, em ordem do que resolve mais pelo menor custo. Se não tiver nada que valha a pena, eu falo na hora.'
  ],
  [
    '03',
    'Proposta com escopo',
    'O que o agente vai fazer, o que ele não vai fazer, prazo e valor. Nada de "depende" depois de assinado.'
  ],
  [
    '04',
    'Contrato e desenvolvimento',
    'Contrato assinado antes de começar. Depois o agente entra em operação, acompanhado, com ajuste conforme as conversas reais aparecem.'
  ]
];

const paraQuem = [
  [
    Search,
    'Você responde a mesma pergunta o dia inteiro',
    'Preço, horário de funcionamento, se tem vaga, como chega. É a dor mais comum e a mais rápida de resolver.'
  ],
  [
    MessageCircle,
    'Mensagem chega fora do horário e esfria',
    'O cliente pergunta às onze da noite e você responde às oito da manhã. Nesse intervalo ele já falou com outro.'
  ],
  [
    ClipboardList,
    'O pedido é anotado e depois digitado de novo',
    'A mesma informação passando por duas mãos é onde o erro nasce — e onde o agente entra mais fácil.'
  ],
  [
    Handshake,
    'Você entra na conversa sem saber do que se trata',
    'Todo orçamento começa com as mesmas três perguntas. Elas podem já estar respondidas quando chegar em você.'
  ]
];

const faqAgentes = [
  {
    question: 'Quanto custa um agente de IA?',
    answer:
      'Entre R$ 400 e R$ 1.200 por agente, conforme o que ele precisa fazer. Um agente que tira ' +
      'dúvida e encaminha para a pessoa certa custa menos que um que consulta disponibilidade, ' +
      'confere preço e monta orçamento.\n\n' +
      'Mais de um agente entra como pacote, com desconto. Tudo é negociado antes e vai para ' +
      'contrato assinado, com escopo e prazo escritos.'
  },
  {
    question: 'Por que o valor só sai depois da visita?',
    answer:
      'Porque o preço depende do que o agente vai fazer, e isso eu só sei vendo o processo. ' +
      'Orçar por telefone, sem olhar a operação, é como dar preço de reforma sem entrar na casa. ' +
      'A visita e a análise não têm custo nenhum.'
  },
  {
    question: 'Minha empresa é pequena demais para isso?',
    answer:
      'Não existe tamanho certo. O que define não é o número de funcionários nem o faturamento: ' +
      'é existir uma tarefa que alguém repete todo dia. Empresa pequena costuma sentir mais o ' +
      'alívio, porque quem responde o WhatsApp normalmente é quem também executa o serviço.'
  },
  {
    question: 'O agente vai responder besteira para o meu cliente?',
    answer:
      'Ele é construído sobre as suas informações — seus serviços, seus preços, suas regras — e ' +
      'não sobre conhecimento genérico da internet. Onde o risco de errar é alto, como fechar ' +
      'preço ou confirmar um pedido, o agente entrega a conversa para você em vez de decidir sozinho.'
  },
  {
    question: 'Preciso trocar o sistema que eu já uso?',
    answer:
      'Não. O agente pode trabalhar com o que você já tem, inclusive só com o WhatsApp. Se a sua ' +
      'empresa já usa um sistema com API, dá para o agente consultar os dados de lá — isso entra ' +
      'no escopo com prazo combinado, não como promessa.'
  },
  {
    question: 'Tem mensalidade?',
    answer:
      'O agente usa um serviço de inteligência artificial que é cobrado por uso, e esse custo ' +
      'depende do volume de conversas da sua empresa. Eu te mostro a estimativa na proposta, ' +
      'antes de você decidir. Nunca aparece uma cobrança que não foi combinada antes.'
  }
];

export default function AgentesIA() {
  return (
    <PageTransition>
      <Seo {...pageSeo.agentes} />

      <section className="page-hero services-hero section-padding compact-hero agentes-hero">
        <div className="services-hero-orb services-orb-one"></div>
        <div className="services-hero-orb services-orb-two"></div>

        <Reveal className="services-hero-copy">
          <span className="eyebrow">Agentes de inteligência artificial</span>

          <h1>Antes de te vender tecnologia, eu vou olhar o seu processo.</h1>

          <p>
            Agentes de IA construídos a partir do que a sua empresa faz todo dia, não a partir de
            um catálogo pronto. Primeiro eu vou até você entender a rotina. Só depois a gente fala
            em desenvolver alguma coisa.
          </p>

          <div className="services-hero-actions">
            <a className="primary-btn" href={WHATSAPP_VISITA} target="_blank" rel="noreferrer">
              Agendar uma visita <ArrowRight size={18} />
            </a>

            <a className="secondary-btn" href="#exemplos">
              Ver exemplos
            </a>
          </div>
        </Reveal>

        <Reveal className="agente-chat" delay={0.15}>
          <div className="agente-chat-topo">
            <span className="agente-chat-avatar">
              <BrainCircuit size={18} />
            </span>

            <div>
              <strong>Agente da sua empresa</strong>
              <small>respondendo agora</small>
            </div>

            <span className="agente-chat-tag">Exemplo</span>
          </div>

          <div className="agente-chat-corpo">
            {conversaExemplo.map(([autor, texto], indice) => (
              <p className={`agente-balao is-${autor}`} key={indice}>
                {texto}
              </p>
            ))}

            <span className="agente-chat-digitando" aria-hidden="true">
              <i></i>
              <i></i>
              <i></i>
            </span>
          </div>

          <p className="agente-chat-rodape">
            Até aqui, ninguém da equipe precisou parar o que estava fazendo.
          </p>
        </Reveal>
      </section>

      <section className="section-padding services-main-section">
        <SectionTitle
          eyebrow="A diferença"
          title="Eu vou até a sua empresa"
          text="Não é reunião online de meia hora. É visita: eu chego, acompanho como a coisa funciona e vejo onde a informação trava."
        />

        <div className="about-process-grid">
          {etapas.map(([numero, titulo, texto]) => (
            <Reveal className="about-process-card" key={numero}>
              <strong>{numero}</strong>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="portfolio-models-note apos-grade">
          <MapPin size={26} />

          <div>
            <p>
              <strong>A visita e a análise não têm custo nenhum.</strong> Atendo Governador Celso
              Ramos e região presencialmente, e o resto do Brasil por chamada de vídeo.
            </p>

            <p>
              Se depois de olhar o seu processo eu achar que não tem nada que compense automatizar,
              eu te digo isso na hora. Prefiro perder uma venda a entregar algo que você não vai usar.
            </p>
          </div>
        </Reveal>
      </section>

      <section id="exemplos" className="section-padding services-main-section">
        <SectionTitle
          eyebrow="Na prática"
          title="O que um agente faz, por tipo de negócio"
          text="Nenhum desses exemplos é genérico: são processos que a gente vê repetidos nas empresas daqui."
        />

        <div className="services-premium-grid">
          {exemplos.map(([Icon, titulo, texto]) => (
            <Reveal className="services-premium-card" key={titulo}>
              <div className="services-card-icon">
                <Icon size={28} />
              </div>

              <h3>{titulo}</h3>
              <p>{texto}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding services-main-section">
        <SectionTitle
          eyebrow="Para quem é"
          title="Reconhece alguma dessas?"
          text="Empresa de qualquer porte. O que define não é o tamanho, é existir uma tarefa que se repete todo dia."
        />

        <div className="project-spec-grid">
          {paraQuem.map(([Icon, titulo, texto]) => (
            <Reveal className="project-spec-card" key={titulo}>
              <Icon size={24} />

              <div>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding about-investment-section">
        <Reveal className="about-investment-card">
          <span className="eyebrow">Investimento</span>

          <h2>Entre R$ 400 e R$ 1.200 por agente</h2>

          <p>
            O que muda o valor é o que o agente precisa resolver sozinho. Um que tira dúvida e
            encaminha para a pessoa certa custa menos que um que consulta disponibilidade, confere
            preço e monta orçamento.
          </p>

          <p>
            Por isso o valor fechado sai depois da análise: eu preciso ver o processo antes de
            dizer o preço. Mais de um agente entra como pacote, com desconto. Tudo é negociado
            antes, e o que for combinado vai para contrato assinado antes de começar.
          </p>

          <a className="primary-btn" href={WHATSAPP_VISITA} target="_blank" rel="noreferrer">
            Quero a análise do meu processo <ArrowRight size={18} />
          </a>
        </Reveal>
      </section>

      <section className="section-padding services-guarantees-section">
        <SectionTitle
          eyebrow="Segurança para contratar"
          title="O que vale aqui vale para qualquer projeto"
          text="Agente de IA entra com as mesmas garantias de um site ou de um sistema."
        />

        <div className="about-guarantees-grid">
          {guarantees.slice(0, 4).map(([Icon, title, text]) => (
            <Reveal className="about-guarantee-card" key={title}>
              <Icon size={26} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding services-faq-section">
        <SectionTitle
          eyebrow="Dúvidas frequentes"
          title="O que perguntam antes de colocar IA na empresa"
          text="Se a sua dúvida não estiver aqui, é só chamar no WhatsApp."
        />

        <Faq items={faqAgentes} />
      </section>

      <CTA />
    </PageTransition>
  );
}
