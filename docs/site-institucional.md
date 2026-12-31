# Evolução do site institucional

## Objetivo

Apresentar a AuronForge como empresa e dar o mesmo destaque aos serviços e aos produtos, conforme decisão de José Eduardo nesta sessão. Aplicar a identidade visual desenvolvida no pacote da marca v0.2.2: bigorna, raio, azul, amarelo, carvão, petróleo, neutros e cores de apoio.

## Conteúdo confirmado

| Item                      | Origem e decisão                                                                                                                                                                          |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Quatro frentes de serviço | Apresentação existente no site público: software/web, hardware/IoT, embarcados e experiências interativas                                                                                 |
| Impressão 3D              | Capacidade futura autorizada pelo responsável; aparece como “Impressão 3D para prototipagem — em breve” na lista de Hardware e IoT, sem nova seção ou anúncio de disponibilidade imediata |
| Cadastro Pastoral         | Usuário confirmou que é produto em produção; página pública em https://pastorapp.com.br/ foi observada sem preenchimento ou envio                                                         |
| Praxis Engenharia         | Usuário confirmou a entrega; site público https://site-praxis-engenharia.vercel.app/ foi observado                                                                                        |
| AuronForge Design System  | Biblioteca usada no site, com links para a documentação pública e o repositório no GitHub                                                                                                 |
| Contatos                  | E-mail, telefone e GitHub preservados; LinkedIn institucional atualizado para https://www.linkedin.com/company/auronforge conforme solicitação do responsável                             |

O endereço PastorApp corresponde a um cadastro operacional, não a uma página comercial; a apresentação não possui botão de solicitar apresentação nem direciona o visitante ao formulário de produção. O site da Praxis é uma entrega para cliente, não um produto próprio.

## Estrutura proposta

Abertura com dois caminhos de navegação de mesmo peso, apresentação da AuronForge e da equipe, serviços, projetos em produção, processo e contato. A empresa aparece imediatamente após a abertura e ocupa a primeira posição no menu. “Projetos” reúne PastorApp, Praxis Engenharia e AuronForge Design System em uma única seção, com a mesma hierarquia de título, área de imagem, descrição curta e três destaques por projeto. A seção usa três colunas acima de 1000 px e uma nas demais larguras. A navegação e a chamada da abertura usam `#projetos`; os identificadores `#produtos` e `#entregas` continuam nos respectivos blocos para preservar âncoras existentes.

O objetivo da revisão é evitar que a extensão ou a ênfase visual do PastorApp sugira superioridade em relação à Praxis. As etiquetas distinguem produto próprio e site para cliente, com a mesma aparência. Não foram inventados depoimentos ou indicadores. Números e depoimentos da página da Praxis não são reproduzidos como credenciais da AuronForge.

## Imagens

Os logos vêm do pacote vetorial da marca. A imagem de compartilhamento foi composta no Figcraft.

Os projetos seguem uma apresentação estática inspirada no portfólio fornecido como referência, https://julioferracini.design/work, sem reutilizar imagens ou a marca do autor. Os quatro projetos ocupam uma grade 2 × 2 em telas largas e uma coluna em telas estreitas. Cada item tem uma área visual com proporção 8:5 e uma legenda.

O PastorApp usa somente a composição de participantes no computador com o autocadastro no celular. As duas telas adicionais de detalhe e filtros foram retiradas da apresentação, assim como o case longo de capacidades e etapas. Os nove PNGs originais continuam preservados em `public/captures/pastorapp`; dois são exibidos. A legenda identifica os dados de demonstração, observados como contas em `exemplo.test`, endereço de exemplo e telefones sequenciais. O cadastro móvel está vazio. `public/captures/pastorapp/manifest.json` registra origem, dimensões e SHA-256 sem caminhos privados.

Praxis, Design System e AI Hub usam capturas das páginas públicas, em 1440 × 960 px, com enquadramento inclinado sobre uma superfície clara. O AI Hub aparece com o selo “Em breve”. Os links para os sites e o GitHub são textuais. O CSS define os enquadramentos e as sobreposições. Todas as imagens têm dimensões explícitas, texto alternativo e carregamento adiado. `public/captures/manifest.json` mantém o registro das capturas automatizadas.

A ferramenta isolada em `tools/production-captures` usa Playwright 1.57.0 com Chromium. O workflow de captura usa Ubuntu 24.04 e executa somente em branches feature; pode ser acionado manualmente para atualizar as imagens. Sua automação bloqueia requisições que alteram estado e interrompe a captura se detectar preenchimento em campos de texto do cadastro. As dependências dessa ferramenta ficam separadas das dependências do site.

## Quem está por trás da AuronForge

A apresentação da equipe integra a seção da empresa, antes dos serviços, com blocos próprios para José Eduardo Marques e Bruna Pessuti. O texto em primeira pessoa conecta formação em Engenharia Eletrônica pelo IFSP, atuação como Engenheiro Full Stack, arquitetura de aplicações e liderança técnica à proposta da AuronForge. O responsável solicitou expressamente a substituição do título “Especialista em frontend” por “Engenheiro Full Stack”.

A trajetória menciona projetos na Serasa, CCEE, Santander e Natura e a atuação atual no Itaú, conforme confirmação do responsável nesta sessão. A formulação apresenta experiências profissionais individuais e não anuncia essas empresas como clientes, parceiras ou apoiadoras da AuronForge. Não foram acrescentadas datas, cargos específicos nesses projetos ou métricas. O LinkedIn já presente no site continua como referência de trajetória.

O responsável escolheu explicitamente a foto de fundo natural, `perfil.jpg`. O arquivo original foi preservado em `public/team/jose-eduardo-marques.jpg` (768 × 768; SHA-256 `d38939b03bc53c9c06398ecfb6910922b2c006e3ffacda9b0bdcbd4e04afb921`). A inspeção não encontrou metadados GPS. Moldura e fundo de apoio são feitos no CSS, sem editar a imagem.

Bruna Pessuti foi incluída como sócia por confirmação expressa do responsável. O vínculo aponta para o perfil exato fornecido: https://www.linkedin.com/in/brunaaspessuti/. O resumo profissional enviado nesta sessão confirma formação técnica em Eletrônica pelo IFSP, Tecnologia em Gestão Hospitalar em andamento e atuação técnica desde 2015, com foco em engenharia clínica desde 2019.

A trajetória segue o mesmo padrão do perfil de José Eduardo: empresas anteriores agrupadas em um parágrafo e atuação atual ao final, com os nomes em destaque. Conforme a atualização fornecida pelo responsável, Bruna atuou na Praxis Engenharia e na Fenotipo e atualmente atua na CalibraMed. O texto anterior que apresentava a Práxis como empregadora atual foi substituído. Não se atribui um cargo específico na CalibraMed.

O responsável confirmou suas contribuições como sócia: resolução de problemas, conhecimentos de eletrônica, liderança técnica, manutenção e supervisão das entregas. O título visível é “Técnica em Eletrônica e Engenharia Clínica”, conforme solicitação do responsável, acompanhado por liderança técnica e supervisão de entregas. A relação de sócia permanece no texto da contribuição à AuronForge. Os três grupos de áreas de atuação refletem essas informações. Não é atribuída formação de engenheira, graduação concluída em Gestão Hospitalar ou papel de cofundadora. As empresas são apresentadas como parte da trajetória individual.

O responsável indicou a foto original de Bruna, preservada em `public/team/bruna-pessuti.jpg` (400 × 400; SHA-256 `9257a990cba0cf8bf19aa725864a6a51496af9f263c3a88c9d39d556dce1e493`). A inspeção não encontrou metadados GPS. A foto substitui a composição tipográfica BP e mantém o enquadramento original, com moldura de apoio azul feita em CSS. O layout apresenta cabeçalho compartilhado de equipe, nomes com a mesma hierarquia e perfis alternados no desktop; no celular, a foto precede o texto. A apresentação de José Eduardo foi preservada, com a qualificação Full Stack, sua trajetória e a foto escolhida.

## Capacidades e construção do PastorApp

O resumo do PastorApp contém uma descrição e três destaques: autocadastro e acesso da coordenação; gestão de participantes com busca e filtros; privacidade no cadastro e histórico de alterações. As capacidades detalhadas permanecem como referência de escopo do projeto, sem ocupar uma seção extensa no site.

A seleção se apoia nos prints fornecidos e nas jornadas implementadas descritas pelo README E2E: https://github.com/AuronForge/sistema-cadastro-pastoral-e2e. As evidências de infraestrutura e automação estão em https://github.com/AuronForge/sistema-cadastro-pastoral-infra. Não são anunciadas capacidades futuras de encontros, música ou gestão financeira, nem uma certificação de privacidade.

Discovery, refinamento, System Design e delivery com apoio de IA, agentes de IA e MCPs aparecem no item “Criar com IA”, dentro da mesma lista de “Como trabalhamos” e atribuídos especificamente ao PastorApp. O banner separado foi removido. A lista agora tem cinco itens, com a mesma hierarquia visual. As decisões e a revisão continuam descritas como responsabilidade humana. O processo não cria um segundo case longo nem afirma que a Praxis foi construída com o mesmo uso de IA, algo não confirmado. O botão de solicitar apresentação continua removido.

## Identidade e comportamento

Hero e contato em carvão, projetos em petróleo, conteúdo em superfícies claras. Azul profundo com branco para botões claros; amarelo com carvão para destaques. A página mantém estilos próprios, sem carregar os antigos estilos globais, Bootstrap ou o provedor MUI na entrada. As dependências e os componentes preexistentes não foram removidos ou atualizados.

Menu móvel de divulgação não modal, fechamento por Escape e retorno de foco ao acionador; âncoras fecham o menu. Link para pular ao conteúdo, uma única heading h1, nomes acessíveis de links externos, foco visível e redução de movimento conforme preferência do visitante. Isso descreve a implementação e não equivale a uma certificação de acessibilidade.

O contato institucional usa https://www.linkedin.com/company/auronforge com o rótulo “LinkedIn”. E-mail, telefone, GitHub e LinkedIn têm ícones SVG decorativos dentro dos links, com o mesmo tamanho e estilo de traço, sem nomes duplicados para leitores de tela. O telefone mantém `tel:+5511979830357` e o GitHub aponta para https://github.com/AuronForge. O e-mail usa `mailto:auron.forge@gmail.com?subject=Contato%20com%20a%20AuronForge`, com assunto preenchido ao abrir o aplicativo de e-mail configurado pelo visitante. A navegação de teclado e o foco visível continuam no próprio link. Os links individuais da equipe continuam associados às respectivas trajetórias profissionais.

## Validação e publicação

O acesso de rede do executor local não resolveu os hosts GitHub e npm. O código publicado foi lido pelo conector GitHub. A instalação local falhou por ENOTFOUND no registro de pacotes, impedindo build, testes e lint locais. As evidências de compilação e de verificação em navegador devem ser registradas a partir da prévia remota antes de aprovação para produção.

O conteúdo de origem foi lido da main publicada. Na inspeção, develop estava dois commits atrás de main, sem alterações próprias à frente. Uma proposta com base na versão publicada deve deixar essa diferença explícita na revisão. Nenhuma promoção para produção é parte da validação da prévia.

### Evidências da primeira prévia

A execução GitHub Actions 49025782499 confirmou build, lint, TypeScript e os testes existentes. A implantação Vercel dpl_CiFj84Lnr6pbu7uWMAFnwiAZ6ioU atingiu READY. Os testes existentes exercitam os tokens do tema; a cobertura numérica não representa a nova página ou seu menu. A revisão visual e os testes de interação no navegador permanecem pendentes: a prévia direcionou o navegador à autenticação Vercel.

A revisão automática identificou e motivou duas correções: navegação a partir do menu móvel transfere o foco ao destino; o aviso de representação editorial da Praxis também é exposto aos leitores de tela. As correções de revisão ainda precisam passar pela execução de CI do seu próprio commit.

### Evidências da galeria anterior do PastorApp (substituída)

No commit aca4cfe7, as execuções GitHub Actions 49038355416 (Feature Branch) e 49038359729 (PR to Develop) concluíram com sucesso; build, lint, TypeScript e testes existentes passaram. A implantação Vercel dpl_FQJ8cHqqMeiT87pECDJ47woBC2TK atingiu READY.

Os arquivos HTML, JavaScript e CSS compilados dessa implantação foram obtidos pelo acesso autenticado da Vercel e servidos localmente com os mesmos recursos públicos para revisão em Chrome via Playwright. A galeria foi exercitada em larguras de 1440, 768, 390 e 320 px: seleção das nove imagens, carregamento dos arquivos, estados de seleção, vínculo para o arquivo original, acionamento por Enter e Espaço e ausência de transbordamento horizontal. Não houve erros de execução da página. As capturas da seção foram inspecionadas em desktop e celular. Essa verificação cobre a galeria; não substitui uma auditoria completa do site ou de acessibilidade. O serviço externo de fontes não estava disponível no executor local, que utilizou a fonte alternativa.

Prévia revisada: https://auronforge-site-institucional-dz3vq6qtz-eduk29s-projects.vercel.app/

### Apresentação estática de portfólio

A composição estática substitui a galeria interativa a pedido do responsável. A validação deve conferir o carregamento dos quatro prints, o empilhamento no celular, ausência de transbordamento horizontal e preservação das ações comerciais. Os resultados da execução do commit atual ficam registrados na revisão do PR #12.
