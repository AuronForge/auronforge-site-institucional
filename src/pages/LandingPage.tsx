import AFTypography from '../shared/ui/atoms/AFTypography'
import AFIcon from '../shared/ui/atoms/AFIcon'
import AFButton from '../shared/ui/atoms/AFButton'
import AFBadge from '../shared/ui/atoms/AFBadge'
import AFSectionKicker from '../shared/ui/atoms/AFSectionKicker'
import AFDivider from '../shared/ui/atoms/AFDivider'
import AFCTAGroup from '../shared/ui/molecules/AFCTAGroup'
import AFInfoCard from '../shared/ui/molecules/AFInfoCard'
import AFStepItem from '../shared/ui/molecules/AFStepItem'
import AFSection from '../shared/ui/organisms/AFSection'
import AFHeader from '../shared/ui/organisms/AFHeader'
import AFHeroSection from '../shared/ui/organisms/AFHeroSection'
import AFAboutSection from '../shared/ui/organisms/AFAboutSection'
import AFServicesSection from '../shared/ui/organisms/AFServicesSection'
import AFProcessSection from '../shared/ui/organisms/AFProcessSection'
import AFProjectsSection from '../shared/ui/organisms/AFProjectsSection'
import AFCollaborationSection from '../shared/ui/organisms/AFCollaborationSection'
import AFContactSection from '../shared/ui/organisms/AFContactSection'
import AFFinalCTASection from '../shared/ui/organisms/AFFinalCTASection'
import AFFooter from '../shared/ui/organisms/AFFooter'

const LandingPage = () => {
  return (
    <>
      <AFHeader
        brandName="AuronForge"
        links={[
          { label: 'Sobre', href: '#about' },
          { label: 'Servicos', href: '#services' },
          { label: 'Processo', href: '#process' },
          { label: 'Projetos', href: '#projects' },
          { label: 'Contato', href: '#contact' },
        ]}
        cta={{ label: 'Fale conosco', href: '#contact' }}
      />

      <AFHeroSection
        title="Design System para times exigentes"
        subtitle="Componentes consistentes, tokens escalaveis e UX refinada para acelerar seus produtos."
        primaryCta={{ label: 'Comecar agora', href: '#projects' }}
        secondaryCta={{ label: 'Ver servicos', href: '#services' }}
      />

      <AFAboutSection
        id="about"
        kicker="Sobre"
        title="Construido para evoluir"
        subtitle="Uma base solida de design e engenharia para equipes de alta performance."
        cards={[
          {
            iconName: 'Bolt',
            title: 'Velocidade',
            description: 'Biblioteca pronta para escalar sem perder consistencia visual.',
          },
          {
            iconName: 'Code',
            title: 'Qualidade',
            description: 'Componentes reutilizaveis, acessiveis e com tokens claros.',
          },
          {
            iconName: 'Science',
            title: 'Inovacao',
            description: 'Estrutura flexivel para experimentar novas ideias rapidamente.',
          },
        ]}
      />

      <AFServicesSection
        id="services"
        kicker="Servicos"
        title="Experiencia completa em design e engenharia"
        subtitle="Pacotes modulares para acelerar entregas com padrao e qualidade."
        services={[
          {
            categoryTag: 'Web Development',
            title: 'Custom Solutions',
            description:
              'Tailored web applications built with cutting-edge technology and best practices.',
            imageSrc:
              'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
            imageAlt: 'Web development illustration',
          },
          {
            categoryTag: 'Cloud Architecture',
            title: 'Scalable Systems',
            description:
              'Design and deploy cloud-native infrastructure that grows with your business.',
            imageSrc:
              'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
            imageAlt: 'Cloud architecture visualization',
          },
          {
            categoryTag: 'AI & Machine Learning',
            title: 'Smart Innovation',
            description:
              'Integrate intelligent automation and predictive analytics into your workflow.',
            imageSrc:
              'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=400&fit=crop',
            imageAlt: 'AI and machine learning concept',
          },
          {
            categoryTag: 'Product Strategy',
            title: 'Roadmap & Growth',
            description:
              'Define product vision, prioritize features, and align teams around impact.',
            imageSrc:
              'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop',
            imageAlt: 'Team strategy session',
          },
        ]}
      />

      <AFProcessSection
        id="process"
        kicker="Processo"
        title="Metodo claro, entrega consistente"
        subtitle="Do discovery ao deploy, mantemos foco em impacto e previsibilidade."
        steps={[
          {
            title: 'Discovery',
            description: 'Mapeamos objetivos, publico e contexto para definir o caminho ideal.',
          },
          {
            title: 'Arquitetura',
            description: 'Estruturamos componentes, tokens e fluxos com base em escalabilidade.',
          },
          {
            title: 'Construcao',
            description: 'Implementamos rapidamente com QA continuo e ajustes finos.',
          },
          {
            title: 'Evolucao',
            description: 'Monitoramos resultados e refinamos para novas demandas.',
            iconName: 'Science',
          },
        ]}
      />

      <AFProjectsSection
        id="projects"
        kicker="Projetos"
        title="Cases que falam por si"
        subtitle="Produtos e plataformas que combinam design sofisticado e engenharia robusta."
        projects={[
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
        ]}
      />

      <AFCollaborationSection
        id="collab"
        title="Colabore com nosso Lab"
        subtitle="Vamos co-criar soluções com visão de produto, tecnologia e design premium."
        cta={{ label: 'Iniciar conversa', href: '#contact' }}
      />

      <AFContactSection
        id="contact"
        title="Contato"
        subtitle="Vamos conversar sobre seu desafio e encontrar a melhor solução."
        contacts={[
          {
            iconName: 'Email',
            label: 'Email',
            value: 'contato@auronforge.dev',
            href: 'mailto:contato@auronforge.dev',
          },
          {
            iconName: 'Phone',
            label: 'Telefone',
            value: '+55 (11) 98765-4321',
            href: 'tel:+5511987654321',
          },
          {
            iconName: 'GitHub',
            label: 'GitHub',
            value: '@auronforge',
            href: 'https://github.com/auronforge',
          },
          {
            iconName: 'LinkedIn',
            label: 'Localizacao',
            value: 'Sao Paulo, Brasil',
          },
        ]}
      />

      <AFFinalCTASection
        id="final-cta"
        title="Pronto para Inovar?"
        subtitle="Junte-se ao Lab e acelere sua proxima entrega com alto impacto."
        primaryCta={{ label: 'Fale com o Lab', href: '#contact' }}
        secondaryCta={{ label: 'Ver projetos', href: '#projects' }}
      />

      <AFFooter
        brandName="AuronForge"
        brandDescription="Laboratorio de design e engenharia para produtos digitais premium."
        links={[
          { label: 'Sobre', href: '#about' },
          { label: 'Servicos', href: '#services' },
          { label: 'Processo', href: '#process' },
          { label: 'Projetos', href: '#projects' },
          { label: 'Contato', href: '#contact' },
        ]}
        socials={[
          { iconName: 'GitHub', href: 'https://github.com/auronforge' },
          { iconName: 'LinkedIn', href: 'https://linkedin.com' },
          { iconName: 'Email', href: 'mailto:contato@auronforge.dev' },
        ]}
        copyright="© 2026 AuronForge. Todos os direitos reservados."
      />

      <section className="af-section" style={{ paddingInline: 24, paddingTop: 96 }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gap: 16 }}>
          <AFTypography variant="display">AuronForge Typography</AFTypography>
          <AFTypography variant="h2">Design system scale</AFTypography>
          <AFTypography variant="h3">Readable and intentional</AFTypography>
          <AFTypography variant="body">
            This block previews the base body rhythm and spacing for the UI copy.
          </AFTypography>
          <AFTypography variant="caption" muted>
            Caption with muted tone
          </AFTypography>
          <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 12 }}>
            <AFTypography variant="body" muted>
              Icon tokens preview
            </AFTypography>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <AFIcon name="Bolt" tone="primary" size={22} />
              <AFIcon name="Memory" tone="muted" size={20} />
              <AFIcon name="Code" tone="default" size={20} />
              <AFIcon name="Science" tone="default" size={20} />
              <AFIcon name="GitHub" tone="muted" size={20} />
              <AFIcon name="LinkedIn" tone="primary" size={20} />
              <AFIcon name="Email" tone="default" size={20} />
              <AFIcon name="Phone" tone="muted" size={20} />
              <AFIcon name="ArrowDownward" tone="default" size={20} />
            </div>
          </div>
          <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 12 }}>
            <AFTypography variant="body" muted>
              Button variants preview
            </AFTypography>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <AFButton label="Primary" variant="primary" />
              <AFButton label="Secondary" variant="secondary" />
              <AFButton label="Outline" variant="outline" />
              <AFButton label="Ghost" variant="ghost" />
              <AFButton label="Link" variant="link" />
              <AFButton label="Destructive" variant="destructive" size="sm" />
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <AFButton label="With Icon" variant="primary" startIconName="Bolt" />
              <AFButton label="Learn More" variant="outline" endIconName="ArrowDownward" />
              <AFButton
                label="GitHub"
                variant="ghost"
                startIconName="GitHub"
                href="https://github.com"
                target="_blank"
              />
            </div>
          </div>
          <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 12 }}>
            <AFTypography variant="body" muted>
              Badge variants preview
            </AFTypography>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <AFBadge label="Default" variant="default" />
              <AFBadge label="Secondary" variant="secondary" />
              <AFBadge label="Outline" variant="outline" />
              <AFBadge label="Destructive" variant="destructive" />
              <AFBadge label="With Icon" variant="default" iconName="Bolt" />
              <AFBadge label="Science" variant="secondary" iconName="Science" />
            </div>
          </div>
          <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 16 }}>
            <AFTypography variant="body" muted>
              Section Kicker preview
            </AFTypography>
            <div style={{ display: 'grid', gap: 12 }}>
              <AFSectionKicker text="Default alignment" />
              <AFSectionKicker text="With icon" iconName="Bolt" />
              <AFSectionKicker text="Center aligned" align="center" iconName="Science" />
              <AFSectionKicker text="Right aligned" align="right" />
            </div>
          </div>
          <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 16 }}>
            <AFTypography variant="body" muted>
              Divider preview
            </AFTypography>
            <div style={{ display: 'grid', gap: 16 }}>
              <div>
                <AFTypography variant="caption" muted>
                  Horizontal (default opacity)
                </AFTypography>
                <AFDivider />
              </div>
              <div>
                <AFTypography variant="caption" muted>
                  Horizontal (low opacity)
                </AFTypography>
                <AFDivider opacity={0.3} />
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', height: 60 }}>
                <AFTypography variant="caption" muted>
                  Vertical
                </AFTypography>
                <AFDivider orientation="vertical" />
                <AFTypography variant="caption" muted>
                  Separated content
                </AFTypography>
              </div>
            </div>
          </div>
          <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 16 }}>
            <AFTypography variant="body" muted>
              CTA Group preview
            </AFTypography>
            <div style={{ display: 'grid', gap: 20 }}>
              <div>
                <AFTypography variant="caption" muted>
                  Left aligned (default)
                </AFTypography>
                <AFCTAGroup
                  primary={{ label: 'Get Started', href: '#' }}
                  secondary={{ label: 'Learn More', href: '#' }}
                />
              </div>
              <div>
                <AFTypography variant="caption" muted>
                  Center aligned
                </AFTypography>
                <AFCTAGroup
                  primary={{ label: 'Get Started', href: '#' }}
                  secondary={{ label: 'Learn More', href: '#' }}
                  align="center"
                />
              </div>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            <AFTypography variant="body" muted>
              Info Card preview
            </AFTypography>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 16,
              }}
            >
              <AFInfoCard
                iconName="Bolt"
                title="High Performance"
                description="Lightning-fast development with optimized tooling and modern architecture."
              />
              <AFInfoCard
                iconName="Code"
                title="Developer Experience"
                description="Clean APIs and intuitive patterns make complex tasks simple."
                hoverable
              />
              <AFInfoCard
                iconName="Science"
                title="Innovation First"
                description="Cutting-edge technology stack with experimental features."
                hoverable
                onClick={() => alert('Card clicked!')}
              />
            </div>
          </div>
          <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 16 }}>
            <AFTypography variant="body" muted>
              Step Item preview
            </AFTypography>
            <div style={{ display: 'grid', gap: 24 }}>
              <AFStepItem
                index={1}
                title="Discovery & Planning"
                description="Define project scope, requirements, and technical architecture."
              />
              <AFStepItem
                index={2}
                title="Development & Testing"
                description="Build features iteratively with continuous integration and quality assurance."
              />
              <AFStepItem
                index={3}
                title="Deploy & Monitor"
                description="Launch to production with ongoing performance monitoring and support."
              />
              <AFDivider />
              <AFStepItem
                iconName="Bolt"
                title="Fast Execution"
                description="Rapid turnaround without compromising quality."
              />
              <AFStepItem
                iconName="Science"
                title="Innovation Driven"
                description="Leveraging the latest technologies and methodologies."
              />
            </div>
          </div>
        </div>
      </section>

      <AFSection
        id="section-preview"
        kicker="Organisms"
        title="Section Component Preview"
        subtitle="Demonstração do organism AFSection com diferentes configurações e alinhamentos."
        align="center"
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <div className="af-glass" style={{ padding: 16 }}>
            <AFTypography variant="body" muted>
              Este conteúdo está dentro de um AFSection com kicker, alinhamento central e subtitle.
            </AFTypography>
          </div>
        </div>
      </AFSection>

      <AFSection title="Seção Compacta" compact>
        <div style={{ display: 'grid', gap: 16 }}>
          <div className="af-glass" style={{ padding: 16 }}>
            <AFTypography variant="body" muted>
              Seção compacta (compact=true) com menos padding vertical.
            </AFTypography>
          </div>
        </div>
      </AFSection>
    </>
  )
}

export default LandingPage
