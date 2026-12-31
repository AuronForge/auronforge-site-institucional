import {
  ActionGroup,
  Badge,
  BulletList,
  Button,
  ContactItem,
  PageShell,
  PillarGrid,
  Section,
  SectionHeader,
  SiteFooter,
  TimelineSection,
} from '@auronforge/design-system/react'
import { useEffect, useRef, useState } from 'react'
import './institutional.css'
import PastorAppShowcase from '../components/PastorAppShowcase'

const email = 'auron.forge@gmail.com'
const emailHref = `mailto:${email}?subject=${encodeURIComponent('Contato com a AuronForge')}`
const links = [
  { label: 'A AuronForge', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
]
const services = [
  {
    title: 'Software e plataformas web',
    icon: (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 8 3 13l5 5m16-10 5 5-5 5M19 4l-6 22" />
      </svg>
    ),
    description:
      'Aplicações, interfaces e integrações construídas a partir das necessidades do seu negócio.',
    items: [
      'Sites institucionais e aplicações web',
      'APIs, dashboards e integrações',
      'Arquitetura de software e interfaces',
    ],
  },
  {
    title: 'Hardware e IoT',
    icon: (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 9h14v14H9zM13 13h6v6h-6zM12 3v6m8-6v6M12 23v6m8-6v6M3 12h6m-6 8h6m14-8h6m-6 8h6" />
      </svg>
    ),
    description: 'Da prototipagem eletrônica à conexão entre dispositivos, sensores e sistemas.',
    items: [
      'Prototipagem eletrônica',
      'Integração de sensores',
      'Conectividade para dispositivos',
      'Impressão 3D para prototipagem — em breve',
    ],
  },
  {
    title: 'Sistemas embarcados',
    icon: (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 5h22v22H5zM11 11h10v10H11zM1 10h4m-4 6h4m-4 6h4m22-12h4m-4 6h4m-4 6h4" />
      </svg>
    ),
    description:
      'Software que aproxima o mundo digital do funcionamento de equipamentos e dispositivos.',
    items: [
      'Firmware e microcontroladores',
      'Integração de hardware e software',
      'Provas de conceito',
    ],
  },
  {
    title: 'Experiências interativas',
    icon: (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 3v6m0 14v6M3 16h6m14 0h6M7 7l4 4m10 10 4 4M7 25l4-4m10-10 4-4M16 11l5 5-5 5-5-5z" />
      </svg>
    ),
    description: 'Tecnologia e criatividade para dar forma a novas maneiras de conectar pessoas.',
    items: ['Instalações interativas', 'Interfaces tangíveis', 'Prototipagem de experiências'],
  },
]
const steps = [
  {
    title: 'Entender',
    description:
      'Começamos pelo contexto, pelo problema e pelo que realmente precisa ser resolvido.',
  },
  {
    title: 'Dar forma',
    description:
      'Definimos escopo, arquitetura e protótipos para orientar as decisões de construção.',
  },
  {
    title: 'Criar com IA',
    description:
      'No PastorApp, IA, agentes e MCPs apoiaram discovery, refinamento, System Design e delivery, com decisões e revisão humanas.',
  },
  {
    title: 'Construir',
    description:
      'Desenvolvemos em ciclos, com colaboração, testes e espaço para ajustar o caminho.',
  },
  {
    title: 'Colocar em uso',
    description: 'Organizamos a entrega, a documentação e os próximos passos de evolução.',
  },
]
function ContactIcon({ kind }: { kind: 'email' | 'linkedin' | 'phone' | 'github' }) {
  const icons = {
    email: (
      <>
        <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
        <path d="m3.5 6 8.5 6 8.5-6" />
      </>
    ),
    linkedin: (
      <>
        <rect x="2.5" y="2.5" width="19" height="19" rx="2" />
        <path d="M7.5 10.5v7m4 0v-7m0 3c0-4 6-4 6 0v4" />
        <circle cx="7.5" cy="7.5" r=".9" fill="currentColor" stroke="none" />
      </>
    ),
    phone: (
      <path d="M21 16.5v3a1.5 1.5 0 0 1-1.7 1.5A19 19 0 0 1 3 4.7 1.5 1.5 0 0 1 4.5 3h3A1.5 1.5 0 0 1 9 4.3c.1.9.3 1.8.6 2.6a1.5 1.5 0 0 1-.4 1.6L7.8 9.9a15 15 0 0 0 6.3 6.3l1.4-1.4a1.5 1.5 0 0 1 1.6-.4c.8.3 1.7.5 2.6.6a1.5 1.5 0 0 1 1.3 1.5Z" />
    ),
    github: (
      <>
        <path d="M9 21v-3.5a3 3 0 0 1 .8-2.2C6.6 15 3.5 13.8 3.5 9a5.4 5.4 0 0 1 1.4-3.7A5 5 0 0 1 5 2s1.3-.4 4 1.4a14 14 0 0 1 6 0C17.7 1.6 19 2 19 2a5 5 0 0 1 .1 3.3A5.4 5.4 0 0 1 20.5 9c0 4.8-3.1 6-6.3 6.3a3 3 0 0 1 .8 2.2V21" />
        <path d="M9 18c-3 1-4.5-1-5.5-2" />
      </>
    ),
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[kind]}
    </svg>
  )
}
function Brand() {
  return (
    <img
      className="brand"
      src="/brand/auronforge-horizontal-dark.svg"
      width="530"
      height="106"
      alt="AuronForge"
    />
  )
}
function Header() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const navigate = (href: string) => {
    if (!open) return
    setOpen(false)
    document.getElementById(href.slice(1))?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a href="#inicio" aria-label="AuronForge — início" onClick={() => navigate('#inicio')}>
          <Brand />
        </a>
        <button
          className="menu-trigger"
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fechar' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
        <nav
          id="navigation"
          className={open ? 'navigation is-open' : 'navigation'}
          aria-label="Navegação principal"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => navigate(l.href)}>
              {l.label}
            </a>
          ))}
          <a className="button gold small" href="#contato" onClick={() => navigate('#contato')}>
            Vamos conversar
          </a>
        </nav>
      </div>
    </header>
  )
}
function Footer() {
  return (
    <SiteFooter
      className="institutional-footer"
      copyright={`© ${new Date().getFullYear()} AuronForge. Todos os direitos reservados.`}
    >
      <a href="#inicio" aria-label="AuronForge — início">
        <Brand />
      </a>
      <a className="footer-back" href="#inicio">
        Voltar ao início
      </a>
    </SiteFooter>
  )
}

export default function LandingPage() {
  return (
    <PageShell header={<Header />} footer={<Footer />} skipLinkLabel="Pular para o conteúdo">
      <section
        className="hero dark"
        data-tone="dark"
        id="inicio"
        tabIndex={-1}
        aria-labelledby="hero-title"
      >
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Engenharia. Criatividade. Propósito.</p>
            <h1 id="hero-title">
              Ideias ganham forma.
              <br />
              <span>Tecnologia ganha propósito.</span>
            </h1>
            <p className="hero-description">
              Conectamos software, hardware e experiências interativas para construir soluções que
              fazem sentido no mundo real.
            </p>
            <ActionGroup className="hero-actions">
              <Button href="#servicos" variant="gold">
                Conhecer serviços
              </Button>
              <Button href="#projetos" variant="outline">
                Conhecer projetos
              </Button>
            </ActionGroup>
          </div>
          <div className="forge" aria-hidden="true">
            <div className="blueprint" />
            <span className="forge-top">PRECISÃO PARA CONSTRUIR</span>
            <img src="/brand/auronforge-symbol-color.svg" width="320" height="360" alt="" />
            <span className="forge-bottom">LIBERDADE PARA TRANSFORMAR</span>
          </div>
        </div>
        <div className="wrap hero-foot">
          <p>Da primeira ideia à solução em uso.</p>
          <span>
            Software <i /> Hardware <i /> Interação
          </span>
        </div>
      </section>
      <Section tone="light" id="sobre" tabIndex={-1} aria-labelledby="about-title">
        <div className="about-grid">
          <SectionHeader
            eyebrow="A AuronForge"
            headingId="about-title"
            title={
              <>
                O cuidado de quem
                <br />
                pensa e constrói.
              </>
            }
          />
          <div>
            <p className="lead">
              Somos um laboratório de tecnologia que aproxima engenharia e criatividade para
              transformar ideias em soluções.
            </p>
            <p>
              Trabalhamos na conexão entre software, hardware e interação. O contexto orienta as
              escolhas: o problema vem primeiro; a tecnologia entra para dar forma à resposta.
            </p>
            <div className="principles">
              <span>Engenharia</span>
              <span>Confiança</span>
              <span>Transformação</span>
            </div>
          </div>
        </div>
        <SectionHeader
          className="team-intro"
          headingAs="h3"
          headingId="team-title"
          eyebrow="Quem está por trás"
          title="Engenharia feita por pessoas."
        />
        <article className="team-profile" aria-labelledby="founder-title">
          <div className="team-portrait">
            <img
              src="/team/jose-eduardo-marques.jpg"
              width="768"
              height="768"
              loading="lazy"
              decoding="async"
              alt="José Eduardo Marques, à frente da AuronForge."
            />
          </div>
          <div className="team-copy">
            <h4 id="founder-title">José Eduardo Marques</h4>
            <p className="team-role">
              Engenheiro eletrônico.
              <br />
              Engenheiro Full Stack e arquiteto de software.
            </p>
            <p>
              Sou formado em Engenharia Eletrônica pelo IFSP e construí minha trajetória em
              desenvolvimento de software, arquitetura de aplicações e liderança técnica.
            </p>
            <p>
              Minha experiência passa por projetos na <strong>Serasa</strong>, <strong>CCEE</strong>
              , <strong>Santander</strong> e <strong>Natura</strong>, em frentes como interfaces,
              design systems, arquitetura de aplicações e liderança técnica. Atualmente, atuo no{' '}
              <strong>Itaú</strong>.
            </p>
            <p>
              Na AuronForge, reúno essa experiência ao trabalho com hardware e interação para
              transformar necessidades reais em soluções — do entendimento do problema à entrega.
            </p>
            <ul className="team-expertise" aria-label="Áreas de atuação">
              <li>
                <Badge>Arquitetura de software</Badge>
              </li>
              <li>
                <Badge>Desenvolvimento Full Stack</Badge>
              </li>
              <li>
                <Badge>Integração de tecnologias</Badge>
              </li>
            </ul>
            <a
              className="text-link team-link"
              href="https://www.linkedin.com/in/edu-marques29/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Trajetória do Eduardo no LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </article>
        <article className="team-profile team-profile--bruna" aria-labelledby="bruna-title">
          <div className="team-portrait">
            <img
              src="/team/bruna-pessuti.jpg"
              width="400"
              height="400"
              loading="lazy"
              decoding="async"
              alt="Bruna Pessuti, sócia da AuronForge."
            />
          </div>
          <div className="team-copy">
            <h4 id="bruna-title">Bruna Pessuti</h4>
            <p className="team-role">
              Técnica em Eletrônica e Engenharia Clínica
              <br />
              Liderança técnica e supervisão de entregas.
            </p>
            <p>
              Sou técnica em Eletrônica pelo IFSP e curso Tecnologia em Gestão Hospitalar. Atuo na
              área técnica desde 2015, com foco em engenharia clínica desde 2019.
            </p>
            <p>
              Minha experiência passa pela <strong>Praxis Engenharia</strong> e pela{' '}
              <strong>Fenotipo</strong>, em frentes como atendimento em campo, liderança técnica,
              manutenção e supervisão de entregas. Atualmente, atuo na <strong>CalibraMed</strong>.
            </p>
            <p>
              Como sócia da AuronForge, contribuo com resolução de problemas, conhecimentos de
              eletrônica, liderança técnica, manutenção e supervisão das entregas.
            </p>
            <ul className="team-expertise" aria-label="Áreas de atuação de Bruna Pessuti">
              <li>
                <Badge>Resolução de problemas</Badge>
              </li>
              <li>
                <Badge>Eletrônica e manutenção</Badge>
              </li>
              <li>
                <Badge>Liderança e supervisão</Badge>
              </li>
            </ul>
            <a
              className="text-link team-link"
              href="https://www.linkedin.com/in/brunaaspessuti/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Trajetória da Bruna no LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </article>
      </Section>
      <Section tone="light" id="servicos" tabIndex={-1} aria-labelledby="services-title">
        <SectionHeader
          layout="split"
          eyebrow="O que fazemos"
          headingId="services-title"
          title={
            <>
              Conhecimento técnico.
              <br />
              Possibilidades concretas.
            </>
          }
          aside={
            <p>
              Serviços para tirar uma ideia do papel, conectar tecnologias ou evoluir uma solução
              existente.
            </p>
          }
        />
        <PillarGrid className="services" columns={4} items={services} />
        <div className="note">
          <p>Seu desafio pode combinar mais de uma dessas áreas.</p>
          <a className="text-link" href="#contato">
            Converse sobre seu projeto
          </a>
        </div>
      </Section>
      <Section
        tone="petrol"
        className="petrol"
        id="projetos"
        tabIndex={-1}
        aria-labelledby="projects-title"
      >
        <SectionHeader
          layout="split"
          eyebrow="Portfólio AuronForge"
          headingId="projects-title"
          title={
            <>
              Projetos em produção
              <br />e em breve.
            </>
          }
          aside={<p>Produtos próprios, projetos para clientes e iniciativas em desenvolvimento.</p>}
        />
        <div className="project-grid">
          <article className="project-item" id="produtos" aria-labelledby="pastor-title">
            <PastorAppShowcase />
            <Badge tone="petrol" className="project-kind">
              Produto próprio · Em produção
            </Badge>
            <h3 id="pastor-title">PastorApp</h3>
            <p className="project-description">
              Sistema de Cadastro Pastoral para organizar participantes e apoiar a rotina da
              coordenação, do autocadastro à consulta das informações.
            </p>
            <BulletList className="project-highlights" aria-label="Destaques do PastorApp">
              <li>Autocadastro e acesso da coordenação</li>
              <li>Gestão de participantes com busca e filtros</li>
              <li>Privacidade no cadastro e histórico de alterações</li>
            </BulletList>
          </article>
          <article className="project-item" id="entregas" aria-labelledby="praxis-title">
            <figure className="project-cover">
              <div className="project-art project-art--site">
                <img
                  src="/captures/praxis-engenharia.jpg"
                  width="1440"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  alt="Página inicial do site da Praxis Engenharia Clínica."
                />
              </div>
              <figcaption>Site institucional · Página em produção.</figcaption>
            </figure>
            <Badge tone="petrol" className="project-kind">
              Site institucional · Em produção
            </Badge>
            <h3 id="praxis-title">Praxis Engenharia</h3>
            <p className="project-description">
              Site institucional para apresentar a atuação em engenharia clínica, os serviços e os
              canais de contato da Praxis Engenharia.
            </p>
            <BulletList className="project-highlights" aria-label="Destaques do site da Praxis">
              <li>Apresentação da empresa e dos serviços</li>
              <li>Navegação pelas áreas de atuação</li>
              <li>Canais de contato com a empresa</li>
            </BulletList>
            <a
              className="project-link"
              href="https://site-praxis-engenharia.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visitar site <span aria-hidden="true">↗</span>
              <span className="sr-only"> da Praxis Engenharia (abre em nova aba)</span>
            </a>
          </article>
          <article className="project-item" aria-labelledby="design-system-title">
            <figure className="project-cover">
              <div className="project-art project-art--site">
                <img
                  src="/captures/auronforge-design-system.jpg"
                  width="1440"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  alt="Página inicial da documentação do AuronForge Design System."
                />
              </div>
              <figcaption>Documentação · Página em produção.</figcaption>
            </figure>
            <Badge tone="petrol" className="project-kind">
              Produto próprio · Em produção
            </Badge>
            <h3 id="design-system-title">AuronForge Design System</h3>
            <p className="project-description">
              Biblioteca de componentes e estilos que usamos neste site para manter a identidade
              visual da AuronForge em cada página.
            </p>
            <BulletList className="project-highlights" aria-label="Destaques do Design System">
              <li>Componentes React com TypeScript</li>
              <li>Paleta de cores e escala tipográfica</li>
              <li>Guias de uso e exemplos no Storybook</li>
            </BulletList>
            <div className="project-links">
              <a
                className="project-link"
                href="https://auronforge-design-system.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visitar site <span aria-hidden="true">↗</span>
                <span className="sr-only"> do AuronForge Design System (abre em nova aba)</span>
              </a>
              <a
                className="project-link"
                href="https://github.com/AuronForge/auronforge-design-system"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver no GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only"> (AuronForge Design System, abre em nova aba)</span>
              </a>
            </div>
          </article>
          <article className="project-item" aria-labelledby="ai-hub-title">
            <figure className="project-cover">
              <div className="project-art project-art--site">
                <img
                  src="/captures/auronforge-ai-hub.jpg"
                  width="1440"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  alt="Página inicial do AuronForge AI Hub."
                />
              </div>
              <figcaption>Prévia do site oficial.</figcaption>
            </figure>
            <Badge tone="petrol" className="project-kind">
              Em breve
            </Badge>
            <h3 id="ai-hub-title">AuronForge AI Hub</h3>
            <p className="project-description">
              Uma iniciativa da AuronForge para explorar como a inteligência artificial pode apoiar
              tarefas do dia a dia e o desenvolvimento de software.
            </p>
            <BulletList className="project-highlights" aria-label="Capacidades do AI Hub">
              <li>
                <strong>Meta-Harness:</strong> Roteamento inteligente, Quality Gate e calibração
                automática.
              </li>
              <li>
                <strong>Squad híbrida:</strong> 16 papéis configuráveis e cinco playbooks.
              </li>
              <li>
                <strong>Plataforma de publicação:</strong> Curadoria, compartilhamento seguro e
                artefatos de IA.
              </li>
            </BulletList>
          </article>
        </div>
      </Section>
      <div data-tone="ice">
        <TimelineSection
          className="process wrap"
          aria-labelledby="process-title"
          eyebrow="Como trabalhamos"
          title={<span id="process-title">Clareza em cada etapa.</span>}
          steps={steps}
        />
      </div>
      <Section
        tone="dark"
        className="dark contact"
        id="contato"
        tabIndex={-1}
        aria-labelledby="contact-title"
      >
        <div className="contact-grid">
          <SectionHeader
            eyebrow="Vamos conversar"
            headingId="contact-title"
            title={
              <>
                Qual ideia vamos
                <br />
                <span>forjar juntos?</span>
              </>
            }
            description="Conte sobre seu projeto e vamos pensar juntos nos próximos passos."
          />
          <div className="contact-links">
            <ContactItem
              variant="inline"
              icon={<ContactIcon kind="email" />}
              label={email}
              className="contact-email"
              href={emailHref}
              aria-label={`Enviar e-mail para a AuronForge: ${email}`}
            />
            <ContactItem
              variant="inline"
              icon={<ContactIcon kind="phone" />}
              label="+55 11 97983-0357"
              href="tel:+5511979830357"
            />
            <div>
              <ContactItem
                variant="inline"
                icon={<ContactIcon kind="github" />}
                label="GitHub"
                href="https://github.com/AuronForge"
                target="_blank"
                rel="noopener noreferrer"
              />
              <ContactItem
                variant="inline"
                icon={<ContactIcon kind="linkedin" />}
                label="LinkedIn"
                href="https://www.linkedin.com/company/auronforge"
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  )
}
