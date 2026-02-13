import AFHeader from '../shared/ui/organisms/AFHeader'
import AFHeroSection from '../shared/ui/organisms/AFHeroSection'
import AFAboutSection from '../shared/ui/organisms/AFAboutSection'
import AFServicesSection from '../shared/ui/organisms/AFServicesSection'
import AFProcessSection from '../shared/ui/organisms/AFProcessSection'
import AFProjectsSection from '../shared/ui/organisms/AFProjectsSection'
import AFContactSection from '../shared/ui/organisms/AFContactSection'
import AFFooter from '../shared/ui/organisms/AFFooter'

// ========== MOCK DATA ==========

const headerLinks = [
  { label: 'Sobre', href: '#about' },
  { label: 'Capacidades', href: '#services' },
  { label: 'Metodologia', href: '#process' },
  { label: 'Contatos', href: '#contact' },
]

const aboutCards = [
  {
    iconName: 'BoltOutlined',
    title: 'Inovação Contínua',
    description:
      'Experimentamos e implementamos as tecnologias mais recentes para criar soluções que definem o futuro.',
  },
  {
    iconName: 'Layers',
    title: 'Engenharia de Excelência',
    description:
      'Desenvolvemos hardware e software com precisão técnica e atenção aos detalhes em cada projeto.',
  },
  {
    iconName: 'Lightbulb',
    title: 'Experiências Únicas',
    description:
      'Criamos soluções interativas que conectam tecnologia e pessoas de formas inovadoras e memoráveis.',
  },
]

const services = [
  {
    categoryTag: 'Hardware',
    title: 'Hardware & IoT',
    description:
      'Desenvolvimento de dispositivos IoT personalizados, prototipagem eletrônica, integração de sensores e conectividade para ambientes inteligentes.',
    imageSrc: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
    imageAlt: 'Hardware e IoT',
  },
  {
    categoryTag: 'Embedded',
    title: 'Sistemas Embarcados',
    description:
      'Firmware otimizado, sistemas em tempo real, microcontroladores e processadores dedicados para aplicações críticas e de alta performance.',
    imageSrc: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
    imageAlt: 'Sistemas embarcados',
  },
  {
    categoryTag: 'Interactive',
    title: 'Experiências Interativas',
    description:
      'Instalações interativas, interfaces tangíveis, realidade aumentada e projetos que combinam tecnologia com arte e design de experiência.',
    imageSrc: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=400&fit=crop',
    imageAlt: 'Experiências interativas',
  },
  {
    categoryTag: 'Software',
    title: 'Software e Plataformas Web',
    description:
      'Desenvolvimento de aplicações web modernas, APIs robustas, dashboards de dados e plataformas escaláveis com arquitetura cloud-native.',
    imageSrc: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop',
    imageAlt: 'Software e plataformas web',
  },
]

const steps = [
  {
    title: 'Descoberta',
    description: 'Análise profunda de requisitos, contexto técnico e objetivos de negócio.',
  },
  {
    title: 'Prototipagem',
    description: 'Desenvolvimento rápido de provas de conceito e validação técnica.',
  },
  {
    title: 'Desenvolvimento',
    description: 'Engenharia de hardware e software com padrões de qualidade rigorosos.',
  },
  {
    title: 'Entrega',
    description: 'Implementação, testes, documentação e suporte técnico completo.',
  },
]

const projects = [
  {
    tag: 'Open Source',
    title: 'Design System Core',
    description:
      'Comprehensive component library with accessibility-first approach and dark mode support.',
    href: 'https://github.com/auronforge/ds-core',
  },
  {
    tag: 'SaaS',
    title: 'Analytics Dashboard',
    description:
      'Real-time data visualization platform with customizable widgets and advanced filtering.',
    href: 'https://github.com/auronforge/analytics',
  },
  {
    tag: 'Internal',
    title: 'Build Pipeline',
    description:
      'Automated CI/CD orchestration for microservices deployment across cloud providers.',
  },
]

const contacts = [
  {
    iconName: 'Email',
    label: 'Email',
    value: 'auron.forge@gmail.com',
    href: 'mailto:auron.forge@gmail.com',
  },
  {
    iconName: 'Phone',
    label: 'Telefone',
    value: '+55 11 97983-0357',
    href: 'tel:+5511979830357',
  },
  {
    iconName: 'GitHub',
    label: 'GitHub',
    value: 'Auronforge',
    href: 'https://github.com/auronforge',
  },
  {
    iconName: 'LinkedIn',
    label: 'Localização',
    value: 'Edu Marques',
    href: 'https://www.linkedin.com/in/edu-marques29/',
  },
]

const footerLinks: { label: string; href: string }[] = []

const footerSocials = [
  { iconName: 'GitHub', href: 'https://github.com/auronforge' },
  { iconName: 'LinkedIn', href: 'https://linkedin.com' },
  { iconName: 'Email', href: 'mailto:contato@auronforge.dev' },
]

const showProjectsSection = false

const LandingPage = () => {
  return (
    <>
      <a className="af-skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <div id="top" />

      <header>
        {/* HEADER */}
        <AFHeader brandName="AuronForge" links={headerLinks} />
      </header>

      <main id="main">
        {/* HERO SECTION */}
        <AFHeroSection
          title="AuronForge"
          subtitle="Forjamos o futuro através da engenharia de hardware, IoT, sistemas embarcados e experiências interativas que transformam ideias em realidade tecnológica."
          primaryCta={{ label: 'Iniciar Projeto', href: '#contact', endIconName: 'ArrowRight' }}
          secondaryCta={{ label: 'Conhecer Soluções', href: '#services' }}
        />

        {/* ABOUT SECTION */}
        <AFAboutSection
          id="about"
          kicker="Sobre Nós"
          title="O que é a AuronForge"
          subtitle="Somos um laboratório de tecnologia que atua na interseção entre engenharia de ponta, criatividade e inovação. Nascemos em 2025 com a paixão por criar soluções interativas e experiências inovadoras para nossos clientes, combinando hardware, IoT e software para materializar essa conexão. Nossa missão é desenvolver soluções tecnológicas avançadas que aceleram a transformação digital com impacto real."
          cards={aboutCards}
        />

        {/* SERVICES SECTION */}
        <AFServicesSection
          id="services"
          kicker="Nossas Capacidades"
          title="Serviços e Soluções"
          subtitle="Oferecemos um portfólio completo de serviços tecnológicos, desde hardware até software, integrando todas as camadas necessárias para projetos de alta complexidade."
          services={services}
        />

        {/* PROCESS SECTION */}
        <AFProcessSection
          id="process"
          kicker="Nossa Metodologia"
          title="Como Trabalhamos"
          subtitle="Aplicamos um processo iterativo e colaborativo que garante resultados de excelência do conceito até a entrega final."
          steps={steps}
        />

        {/* PROJECTS SECTION */}
        {showProjectsSection && (
          <AFProjectsSection
            id="projects"
            kicker="Projetos"
            title="Cases que falam por si"
            subtitle="Produtos e plataformas que combinam design sofisticado e engenharia robusta."
            projects={projects}
          />
        )}

        {/* CONTACT SECTION */}
        <AFContactSection
          id="contact"
          title="Colabore com nosso Lab"
          subtitle="Vamos criar soluções com visão de produto, tecnologia e identidade! Acelere sua próxima entrega, em contato conosco."
          contacts={contacts}
        />
      </main>

      {/* FOOTER */}
      <AFFooter
        brandName="AuronForge"
        brandDescription=""
        links={footerLinks}
        socials={footerSocials}
        copyright="© 2026 AuronForge. Todos os direitos reservados."
      />
    </>
  )
}

export default LandingPage
