# AuronForge — Site institucional

Site da **AuronForge** para apresentar serviços, produtos e entregas. Implementação em React 19, TypeScript e Vite, com publicação na Vercel.

## Conteúdo

- Serviços de software, hardware/IoT, sistemas embarcados e experiências interativas.
- Sistema de Cadastro Pastoral: produto em uso, apresentado conforme confirmação do responsável.
- Praxis Engenharia: entrega de site institucional, com link para a aplicação pública.
- Apresentação da empresa, processo de trabalho e contatos.

Serviços e produtos recebem ações de entrada e seções de destaque próprias. A seção de projetos inclui o [AuronForge Design System](https://auronforge-design-system.vercel.app/) e seu [repositório no GitHub](https://github.com/AuronForge/auronforge-design-system).

## Desenvolvimento

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run typecheck
npm run lint
npm run test:coverage
```

## AuronForge Design System

O site usa `@auronforge/design-system@0.6.0`. O arquivo [auronforge-design-system-0.6.0.tgz](vendor/auronforge-design-system-0.6.0.tgz) foi empacotado da tag `v0.6.0` com Node 22, `npm run build:lib` e `npm pack`. O lockfile fixa a integridade do pacote e o `npm ci` resolve o arquivo a partir do próprio checkout.

O ponto de entrada importa `styles.css` uma vez. O `PageShell` delimita o tema e oferece o link para pular ao conteúdo. Cada seção usa o tom definido por `data-tone`.

- O hero usa `Button` e `ActionGroup`. A composição local mantém a faixa inferior, sem slot equivalente no `HeroSection` da versão 0.6.0.
- `Section` e `SectionHeader` estruturam apresentação, equipe, serviços, projetos e contato. A equipe e os projetos usam `Badge`, e os destaques dos projetos usam `BulletList`. O site mantém as mídias e o `PastorAppShowcase`.
- `PillarGrid` apresenta os serviços e `TimelineSection` exibe as cinco etapas do processo. Os quatro canais usam `ContactItem` inline para preservar os grupos de links.
- `SiteFooter` compõe o rodapé. O cabeçalho local controla a abertura do menu móvel, o fechamento por Escape e o foco no destino de cada âncora.

Para atualizar a versão, gere o pacote da nova tag, salve-o em `vendor/` e execute `npm install ./vendor/auronforge-design-system-<versão>.tgz`.

O ponto de reversão anterior à adoção do Design System é o commit `fb17c2f`. Reverta os commits da integração em conjunto para restaurar o JSX, o CSS, os manifestos e o estado de `vendor/`.

## Estrutura

- `src/pages/LandingPage.tsx`: conteúdo institucional e navegação responsiva.
- `src/pages/institutional.css`: estilos e aplicação da identidade visual.
- `public/brand/`: logos vetoriais, favicons e imagem de compartilhamento.
- `src/shared/`: componentes e tema da implementação anterior, exercitados pelas suítes Jest. MUI e Emotion sustentam esse código. A entrada da landing page usa o Design System, e o Bootstrap foi removido dos manifestos.
- `docs/site-institucional.md`: decisões de conteúdo, fontes e limites da proposta.

O site usa navegação por âncoras, contato por e-mail e telefone e links para a Praxis Engenharia, a documentação do Design System e o GitHub. Não recebe cadastros nem armazena dados de visitantes. O formulário de cadastro do PastorApp permanece em seu próprio domínio.

A publicação de prévia deve ser validada antes da promoção para o endereço de produção. O fluxo de branches e os workflows existentes foram preservados.

**Empresa:** AuronForge. **Engenheiro responsável:** José Eduardo Marques.
