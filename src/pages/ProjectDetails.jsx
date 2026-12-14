import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Layers3,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  Smartphone,
  Target,
  Zap
} from 'lucide-react';

import PageTransition from '../components/PageTransition.jsx';
import Seo from '../components/Seo.jsx';
import Reveal from '../components/Reveal.jsx';
import CTA from '../components/CTA.jsx';
import Faq from '../components/Faq.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { projetosPublicados } from '../data/projects.js';
import { guaranteesStrip } from '../data/guarantees.js';
import { pageSeo, projectSeo } from '../data/seo.js';

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projetosPublicados.find((item) => item.slug === slug);

  if (!project) {
    return (
      <PageTransition>
        <Seo {...pageSeo.notFound} />

        <section className="section-padding compact-hero">
          <h1>Projeto não encontrado</h1>
          <Link className="secondary-btn" to="/portfolio">
            Voltar ao portfólio
          </Link>
        </section>
      </PageTransition>
    );
  }

  const isModel = project.kind === 'modelo';
  const isClient = project.kind === 'cliente';

  const relacionados = (project.related || [])
    .map((slug) => projetosPublicados.find((item) => item.slug === slug))
    .filter(Boolean);

  const whatsappMessage = encodeURIComponent(project.ctaMessage || `Olá, vi o projeto ${project.title} da AJ Digital e quero algo parecido.`);
  const whatsappLink = `https://wa.me/5548991087702?text=${whatsappMessage}`;

  return (
    <PageTransition>
      <Seo {...projectSeo(project)} type="article" />

      <section className="page-hero project-detail-hero section-padding">
        <div className="project-detail-orb detail-orb-one"></div>
        <div className="project-detail-orb detail-orb-two"></div>

        <Reveal className="project-detail-copy">
          <Link className="back-link" to="/portfolio">
            <ArrowLeft size={17} /> Voltar ao portfólio
          </Link>

          <div className="project-detail-tags">
            <span className="eyebrow">{project.category}</span>

            {isModel && (
              <span className="project-kind-badge is-static">
                <FlaskConical size={13} /> Modelo demonstrativo
              </span>
            )}

            {isClient && (
              <span className="project-kind-badge is-static is-client">
                <BadgeCheck size={13} /> Projeto de cliente · no ar
              </span>
            )}

            <span className="project-model-name">
              {project.title}
              {project.clientLocation ? ` · ${project.clientLocation}` : ''}
            </span>
          </div>

          <h1>{project.searchTitle || project.title}</h1>

          <p>{project.description}</p>

          <div className="hero-actions">
            <a
              className="primary-btn"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              {isClient ? 'Abrir o site do cliente' : 'Abrir projeto'} <ExternalLink size={18} />
            </a>

            <a
              className="secondary-btn"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              {project.ctaText || 'Quero algo parecido'}
            </a>
          </div>

          {isModel && (
            <p className="project-detail-disclaimer">
              Este é um modelo demonstrativo criado pela AJ Digital para mostrar o padrão de
              entrega. Pode abrir e navegar à vontade — o projeto da sua empresa é feito do zero,
              com o conteúdo, as cores e as funcionalidades que fizerem sentido para o seu
              negócio.
            </p>
          )}

          {isClient && (
            <p className="project-detail-disclaimer">
              Este é um projeto de cliente, desenvolvido pela AJ Digital e publicado no domínio
              próprio da empresa. Não é demonstração: é o site que ela usa para receber contato
              todo dia.
            </p>
          )}
        </Reveal>

        <Reveal className="detail-premium-mockup" delay={0.12}>
          <div className="browser-bar gold-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="detail-mockup-content">
            <span className="detail-mockup-badge">
              {isModel ? 'Modelo demonstrativo' : 'Projeto de cliente'}
            </span>
            <h3>{project.title}</h3>

            <div className="detail-mock-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="detail-mock-grid">
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>

          <div className="detail-floating-card detail-card-one">
            <Smartphone size={18} />
            <div>
              <strong>Mobile First</strong>
              <small>Experiência no celular</small>
            </div>
          </div>

          <div className="detail-floating-card detail-card-two">
            <MessageCircle size={18} />
            <div>
              <strong>WhatsApp</strong>
              <small>Contato direto</small>
            </div>
          </div>
        </Reveal>
      </section>

      {project.numeros?.length > 0 && (
        <section className="project-numbers-section">
          <div className="portfolio-stats-wrap">
            {project.numeros.map(([valor, rotulo]) => (
              <Reveal className="portfolio-stat-card" key={rotulo}>
                <strong>{valor}</strong>
                <span>{rotulo}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="project-numbers-fonte">
            <BadgeCheck size={16} />
            <span>
              Números conferíveis no site do cliente. O crédito "Desenvolvido por AJ Digital"
              está no rodapé de{' '}
              <a href={project.link} target="_blank" rel="noreferrer">
                {project.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}
              </a>
              .
            </span>
          </Reveal>
        </section>
      )}

      <section className="section-padding project-overview-section">
        <div className="project-overview-grid">
          <Reveal className="project-overview-card">
            <span className="eyebrow">Visão geral</span>
            <h2>{isModel ? 'O que esse modelo entrega' : 'O que foi desenvolvido'}</h2>
            <p>{project.longDescription}</p>

            {project.result && (
              <div className="project-result-box">
                <Rocket size={22} />
                <span>{project.result}</span>
              </div>
            )}
          </Reveal>

          <Reveal className="project-objective-card" delay={0.12}>
            <Target size={30} />
            <h3>Objetivo do projeto</h3>
            <p>{project.objective}</p>

            {project.positioning && (
              <>
                <h3>Posicionamento</h3>
                <p>{project.positioning}</p>
              </>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section-padding project-highlights-section">
        <Reveal className="project-section-heading">
          <span className="eyebrow">Destaques principais</span>
          <h2>{isModel ? 'Principais diferenciais desse modelo' : 'Principais diferenciais do projeto'}</h2>
        </Reveal>

        <div className="project-highlights-grid">
          {project.highlights?.map((item) => (
            <Reveal className="project-highlight-card" key={item}>
              <CheckCircle2 size={22} />
              <span>{item}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-padding project-features-section">
        <div className="project-feature-layout">
          <Reveal className="project-feature-copy">
            <span className="eyebrow">Estrutura completa</span>
            <h2>{isModel ? 'Tudo que esse projeto pode incluir' : 'Tudo que esse projeto inclui'}</h2>
            <p>
              Uma estrutura pensada para apresentar melhor a empresa, valorizar seus serviços
              ou produtos e facilitar a decisão do cliente.
            </p>
          </Reveal>

          <div className="project-feature-list">
            {project.features?.map((item) => (
              <Reveal className="project-feature-item" key={item}>
                <BadgeCheck size={21} />
                <span>{item}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding project-benefits-section">
        <Reveal className="project-section-heading">
          <span className="eyebrow">Benefícios para o negócio</span>
          <h2>{isModel ? 'Por que esse modelo pode fazer diferença' : 'Por que esse projeto faz diferença'}</h2>
        </Reveal>

        <div className="project-benefits-grid">
          {project.benefits?.map((item) => (
            <Reveal className="project-benefit-card" key={item}>
              <Zap size={22} />
              <p>{item}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {project.telas?.length > 0 && (
        <section className="section-padding project-screens-section">
          <SectionTitle
            eyebrow="Por dentro do projeto"
            title="As telas que foram para o ar"
            text="Capturas do site publicado. Pode abrir e conferir cada uma delas funcionando."
          />

          <div className="project-screens-grid">
            {project.telas.map(([src, descricao]) => (
              <Reveal className="project-screen" key={src}>
                <a href={project.link} target="_blank" rel="noreferrer">
                  <img src={src} alt={descricao} width="1280" height="640" loading="lazy" decoding="async" />
                </a>

                <span>{descricao}</span>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {project.engenharia && (
        <section className="section-padding project-engine-section">
          <SectionTitle
            eyebrow="Como foi construído"
            title={project.engenharia.title}
            text={project.engenharia.intro}
          />

          <div className="project-spec-grid">
            {project.engenharia.pontos.map(([Icon, nome, texto]) => (
              <Reveal className="project-spec-card" key={nome}>
                <Icon size={24} />

                <div>
                  <h3>{nome}</h3>
                  <p>{texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {project.admin && (
        <section className="section-padding project-admin-section">
          <SectionTitle
            eyebrow="Painel administrativo"
            title={project.admin.title}
            text={project.admin.intro}
          />

          <div className="project-admin-screens">
            {project.admin.telas.map(([nome, texto]) => (
              <Reveal className="project-admin-screen" key={nome}>
                <h3>{nome}</h3>
                <p>{texto}</p>
              </Reveal>
            ))}
          </div>

          <div className="project-spec-grid">
            {project.admin.recursos.map(([Icon, nome, texto]) => (
              <Reveal className="project-spec-card" key={nome}>
                <Icon size={24} />

                <div>
                  <h3>{nome}</h3>
                  <p>{texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="section-padding project-mobile-section">
        <div className="project-mobile-content">
          <Reveal className="project-mobile-copy">
            <span className="eyebrow">Experiência mobile</span>

            <h2>Feito para funcionar muito bem no celular.</h2>

            <p>{project.mobileExperience}</p>

            <div className="project-app-box">
              <MonitorSmartphone size={24} />
              <div>
                <h3>Possibilidade de evolução para aplicativo</h3>
                <p>{project.appPossibility}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="project-phone-visual" delay={0.12}>
            <div className="project-phone">
              <div className="project-phone-screen">
                <span>Mobile First</span>
                <h3>{project.title}</h3>
                <div></div>
                <div></div>
                <button>WhatsApp</button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding project-details-info-section">
        <div className="project-info-grid">
          <Reveal className="project-info-card">
            <Layers3 size={28} />
            <h3>Seções do projeto</h3>

            <div className="project-tags">
              {project.sections?.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>

          <Reveal className="project-info-card" delay={0.12}>
            <MonitorSmartphone size={28} />
            <h3>Tecnologias e recursos</h3>

            <div className="project-tags">
              {project.technologies?.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>

          <Reveal className="project-info-card" delay={0.18}>
            <Target size={28} />
            <h3>Ideal para</h3>

            <div className="project-tags">
              {project.idealFor?.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {project.faq?.length > 0 && (
        <section className="section-padding project-faq-section">
          <SectionTitle
            eyebrow={isModel ? 'Dúvidas desse modelo' : 'Dúvidas desse projeto'}
            title="O que costumam perguntar antes de fechar"
            text="Preço, prazo e garantia estão respondidos na página inicial. Aqui ficam as dúvidas específicas desse tipo de projeto."
          />

          <Faq items={project.faq} />
        </section>
      )}

      {relacionados.length > 0 && (
        <section className="section-padding project-related-section">
          <SectionTitle
            eyebrow="Modelo parecido"
            title="Compare antes de decidir"
            text="Dois caminhos diferentes para necessidades diferentes. Vale abrir os dois."
          />

          <div className="project-related-grid">
            {relacionados.map((item) => (
              <Reveal key={item.slug}>
                <Link className="project-related-card" to={`/portfolio/${item.slug}`}>
                  <span className="tag">{item.category}</span>
                  <h3>{item.searchTitle || item.title}</h3>
                  <p>{item.description}</p>
                  <span className="text-link">
                    Ver esse modelo <ArrowRight size={17} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="section-padding project-final-cta-section">
        <Reveal className="project-final-cta">
          <span className="eyebrow">Quer algo parecido?</span>

          <h2>
            Sua empresa também pode ter uma presença digital nesse nível.
          </h2>

          <p>
            A AJ Digital adapta a estrutura, o visual e a estratégia conforme o seu segmento,
            seu público e o objetivo principal do projeto.
          </p>

          <ul className="project-guarantee-strip">
            {guaranteesStrip.map(([Icon, label]) => (
              <li key={label}>
                <Icon size={16} /> {label}
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <a
              className="primary-btn"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              {project.ctaText || 'Quero algo parecido'} <ArrowRight size={18} />
            </a>

            <a
              className="secondary-btn"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              Abrir projeto <ExternalLink size={18} />
            </a>
          </div>
        </Reveal>
      </section>

      <CTA />
    </PageTransition>
  );
}