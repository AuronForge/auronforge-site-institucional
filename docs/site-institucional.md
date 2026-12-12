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

Os logos vêm do pacote vetorial da marca. A imagem de compartilhamento foi composta no Figcraft. As apresentações visuais de PastorApp e Praxis são editoriais, não capturas de tela; a representação da Praxis é identificada dessa forma. Capturas reais podem substituí-las após preparação e validação. Não usar imagens com dados de participantes, informações médicas ou contatos pessoais. A página pública do PastorApp foi apenas lida; nenhum cadastro foi enviado.

## Identidade e comportamento

Hero e contato em carvão, produto em petróleo, conteúdo em superfícies claras. Azul profundo com branco para botões claros; amarelo com carvão para destaques. A página mantém estilos próprios, sem carregar os antigos estilos globais, Bootstrap ou o provedor MUI na entrada. As dependências e os componentes preexistentes não foram removidos ou atualizados.

Menu móvel de divulgação não modal, fechamento por Escape e retorno de foco ao acionador; âncoras fecham o menu. Link para pular ao conteúdo, uma única heading h1, nomes acessíveis de links externos, foco visível e redução de movimento conforme preferência do visitante. Isso descreve a implementação e não equivale a uma certificação de acessibilidade.

## Validação e publicação

O acesso de rede do executor local não resolveu os hosts GitHub e npm. O código publicado foi lido pelo conector GitHub. A instalação local falhou por ENOTFOUND no registro de pacotes, impedindo build, testes e lint locais. As evidências de compilação e de verificação em navegador devem ser registradas a partir da prévia remota antes de aprovação para produção.

O conteúdo de origem foi lido da main publicada. Na inspeção, develop estava dois commits atrás de main, sem alterações próprias à frente. Uma proposta com base na versão publicada deve deixar essa diferença explícita na revisão. Nenhuma promoção para produção é parte da validação da prévia.


### Evidências da primeira prévia

A execução GitHub Actions 49025782499 confirmou build, lint, TypeScript e os testes existentes. A implantação Vercel dpl_CiFj84Lnr6pbu7uWMAFnwiAZ6ioU atingiu READY. Os testes existentes exercitam os tokens do tema; a cobertura numérica não representa a nova página ou seu menu. A revisão visual e os testes de interação no navegador permanecem pendentes: a prévia direcionou o navegador à autenticação Vercel.

A revisão automática identificou e motivou duas correções: navegação a partir do menu móvel transfere o foco ao destino; o aviso de representação editorial da Praxis também é exposto aos leitores de tela. As correções de revisão ainda precisam passar pela execução de CI do seu próprio commit.
