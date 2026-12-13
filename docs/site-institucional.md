# Evolução do site institucional

## Objetivo

Apresentar a AuronForge como empresa e dar o mesmo destaque aos serviços e aos produtos, conforme decisão de José Eduardo nesta sessão. Aplicar a identidade visual desenvolvida no pacote da marca v0.2.2: bigorna, raio, azul, amarelo, carvão, petróleo, neutros e cores de apoio.

## Conteúdo confirmado

| Item | Origem e decisão |
| --- | --- |
| Quatro frentes de serviço | Apresentação existente no site público: software/web, hardware/IoT, embarcados e experiências interativas |
| Cadastro Pastoral | Usuário confirmou que é produto em produção; página pública em https://pastorapp.com.br/ foi observada sem preenchimento ou envio |
| Praxis Engenharia | Usuário confirmou a entrega; site público https://site-praxis-engenharia.vercel.app/ foi observado |
| Produtos futuros | Design System e projetos fictícios não são anunciados como produtos disponíveis |
| Contatos | E-mail, telefone, GitHub e LinkedIn do responsável preservados a partir da seção de contato do site existente |

O endereço PastorApp corresponde a um cadastro operacional, não a uma página comercial. A ação do produto é “Solicitar apresentação”, com abertura do cliente de e-mail. O site da Praxis é uma entrega da AuronForge, não um produto próprio.

## Estrutura proposta

Abertura com dois caminhos de navegação de mesmo peso, apresentação da AuronForge, serviços, produto em uso, entrega Praxis, processo e contato. A empresa aparece imediatamente após a abertura e também ocupa a primeira posição no menu. Títulos, descrições e hierarquia foram revistos para apresentar a empresa com clareza. Nenhum depoimento, cliente adicional ou indicador de resultado foi inventado. Números e depoimentos publicados pela Praxis não são reproduzidos como credenciais da AuronForge.

## Imagens

Os logos vêm do pacote vetorial da marca. A imagem de compartilhamento foi composta no Figcraft.

A apresentação do PastorApp segue uma composição de portfólio estática, inspirada no ritmo visual da referência https://julioferracini.design/work, sem reutilizar imagens ou marca do autor. Uma tela ampla de participantes é combinada com o autocadastro em uma moldura de celular. Dois blocos abaixo mostram detalhes do participante e filtros, com fundos de apoio, inclinações suaves e espaçamento assimétrico no desktop. No celular, os blocos ficam em uma coluna. Não há botões de seleção, carrossel, rotação automática ou interação necessária para ver os quatro prints. O botão “Solicitar apresentação” foi removido; o contato institucional permanece no fim da página.

Os nove PNGs fornecidos permanecem preservados em `public/captures/pastorapp`; quatro são exibidos na composição atual. Os arquivos não foram editados: enquadramentos, sobreposições e inclinações são feitos apenas no CSS. A inspeção local identificou contas em `exemplo.test`, endereço “Rua Exemplo” e telefones sequenciais, indicando uma base de demonstração. A legenda identifica essa condição; o cadastro móvel está vazio. `public/captures/pastorapp/manifest.json` registra origem, dimensões e SHA-256 sem publicar caminhos privados do computador. Revisar os dados visíveis antes de substituir imagens.

Praxis é apresentada pela captura real de sua página pública, em 1440 × 960 px, sobre uma superfície clara com enquadramento inclinado. A ação “Visitar site” permanece junto à descrição. As molduras de navegador e os links para ampliar capturas foram retirados. `public/captures/manifest.json` mantém o registro das capturas públicas automatizadas. Todas as imagens têm dimensões explícitas, texto alternativo e carregamento adiado.

A ferramenta isolada em `tools/production-captures` usa Playwright 1.57.0 com Chromium. O workflow de captura usa Ubuntu 24.04 e executa somente em branches feature; pode ser acionado manualmente para atualizar as imagens. Sua automação bloqueia requisições que alteram estado e interrompe a captura se detectar preenchimento em campos de texto do cadastro. As dependências dessa ferramenta ficam separadas das dependências do site.

## Quem está por trás da AuronForge

A apresentação da equipe integra a seção da empresa, antes dos serviços, com blocos próprios para José Eduardo Marques e Bruna Pessuti. O texto em primeira pessoa conecta formação em Engenharia Eletrônica pelo IFSP, atuação como Engenheiro Full Stack, arquitetura de aplicações e liderança técnica à proposta da AuronForge. O responsável solicitou expressamente a substituição do título “Especialista em frontend” por “Engenheiro Full Stack”.

A trajetória menciona projetos na Serasa, CCEE, Santander e Natura e a atuação atual no Itaú, conforme confirmação do responsável nesta sessão. A formulação apresenta experiências profissionais individuais e não anuncia essas empresas como clientes, parceiras ou apoiadoras da AuronForge. Não foram acrescentadas datas, cargos específicos nesses projetos ou métricas. O LinkedIn já presente no site continua como referência de trajetória.

O responsável escolheu explicitamente a foto de fundo natural, `perfil.jpg`. O arquivo original foi preservado em `public/team/jose-eduardo-marques.jpg` (768 × 768; SHA-256 `d38939b03bc53c9c06398ecfb6910922b2c006e3ffacda9b0bdcbd4e04afb921`). A inspeção não encontrou metadados GPS. Moldura e fundo de apoio são feitos no CSS, sem editar a imagem.

Bruna Pessuti foi incluída como sócia por confirmação expressa do responsável. O vínculo aponta para o perfil exato fornecido: https://www.linkedin.com/in/brunaaspessuti/. O resumo profissional enviado nesta sessão confirma formação técnica em Eletrônica pelo IFSP, Tecnologia em Gestão Hospitalar em andamento e atuação técnica desde 2015, com foco em engenharia clínica desde 2019.

A trajetória segue o mesmo padrão do perfil de José Eduardo: empresas anteriores agrupadas em um parágrafo e atuação atual ao final, com os nomes em destaque. Conforme a atualização fornecida pelo responsável, Bruna atuou na Praxis Engenharia e na Fenotipo e atualmente atua na CalibraMed. O texto anterior que apresentava a Práxis como empregadora atual foi substituído. Não se atribui um cargo específico na CalibraMed.

O responsável confirmou suas contribuições como sócia: resolução de problemas, conhecimentos de eletrônica, liderança técnica, manutenção e supervisão das entregas. O título e os três grupos de áreas de atuação refletem essas informações. Não é atribuída formação de engenheira, graduação concluída em Gestão Hospitalar ou papel de cofundadora. As empresas são apresentadas como parte da trajetória individual.

O responsável indicou a foto original de Bruna, preservada em `public/team/bruna-pessuti.jpg` (400 × 400; SHA-256 `9257a990cba0cf8bf19aa725864a6a51496af9f263c3a88c9d39d556dce1e493`). A inspeção não encontrou metadados GPS. A foto substitui a composição tipográfica BP e mantém o enquadramento original, com moldura de apoio azul feita em CSS. O layout apresenta cabeçalho compartilhado de equipe, nomes com a mesma hierarquia e perfis alternados no desktop; no celular, a foto precede o texto. A apresentação de José Eduardo foi preservada, com a qualificação Full Stack, sua trajetória e a foto escolhida.

## Capacidades e construção do PastorApp

A pedido do responsável, a seção documenta as capacidades entregues: autocadastro responsivo; consulta, edição, inativação e reativação de participantes; busca, filtros, paginação e ordenação; autenticação e gestão de contas da coordenação; aviso e aceite de privacidade e cadastro de responsável para menores; histórico de alterações.

A seleção se apoia nos prints fornecidos e nas jornadas implementadas descritas pelo README atual do repositório E2E: https://github.com/AuronForge/sistema-cadastro-pastoral-e2e. As evidências de infraestrutura e automação de entrega estão em https://github.com/AuronForge/sistema-cadastro-pastoral-infra. Os READMEs iniciais de frontend e backend ainda apresentam escopo previsto e não foram tratados isoladamente como prova de entrega. Não são anunciadas capacidades futuras de encontros, música ou gestão financeira, nem uma certificação de privacidade.

O case mostra quatro etapas: Discovery, Refinamento, System Design e Delivery. O responsável confirmou nesta sessão o uso de IA, agentes de IA e MCPs como apoio ao trabalho. O texto descreve a conexão entre contexto, ferramentas, documentação, implementação e verificações, mantendo a responsabilidade por decisões e revisão com a engenharia. Não há alegações de autonomia total, ganhos de produtividade ou métricas sem evidência. O botão de solicitar apresentação foi removido, assim como essa sugestão no texto de contato.

## Identidade e comportamento

Hero e contato em carvão, produto em petróleo, conteúdo em superfícies claras. Azul profundo com branco para botões claros; amarelo com carvão para destaques. A página mantém estilos próprios, sem carregar os antigos estilos globais, Bootstrap ou o provedor MUI na entrada. As dependências e os componentes preexistentes não foram removidos ou atualizados.

Menu móvel de divulgação não modal, fechamento por Escape e retorno de foco ao acionador; âncoras fecham o menu. Link para pular ao conteúdo, uma única heading h1, nomes acessíveis de links externos, foco visível e redução de movimento conforme preferência do visitante. Isso descreve a implementação e não equivale a uma certificação de acessibilidade.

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
