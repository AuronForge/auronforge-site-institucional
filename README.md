# AuronForge — Site institucional

Site da **AuronForge** para apresentar serviços, produtos e entregas. Implementação em React 19, TypeScript e Vite, com publicação na Vercel.

## Conteúdo

- Serviços de software, hardware/IoT, sistemas embarcados e experiências interativas.
- Sistema de Cadastro Pastoral: produto em uso, apresentado conforme confirmação do responsável.
- Praxis Engenharia: entrega de site institucional, com link para a aplicação pública.
- Apresentação da empresa, processo de trabalho e contatos.

Serviços e produtos recebem ações de entrada e seções de destaque próprias. O Design System não integra a vitrine pública de produtos nesta versão.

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

## Estrutura

- `src/pages/LandingPage.tsx`: conteúdo institucional e navegação responsiva.
- `src/pages/institutional.css`: estilos e aplicação da identidade visual.
- `public/brand/`: logos vetoriais, favicons e imagem de compartilhamento.
- `src/shared/`: componentes preexistentes preservados; não são importados pela nova página.
- `docs/site-institucional.md`: decisões de conteúdo, fontes e limites da proposta.

O site usa navegação por âncoras, contato por e-mail e telefone e acesso externo à entrega Praxis. Não recebe cadastros nem armazena dados de visitantes. O formulário de cadastro do PastorApp permanece em seu próprio domínio.

A publicação de prévia deve ser validada antes da promoção para o endereço de produção. O fluxo de branches e os workflows existentes foram preservados.

**Empresa:** AuronForge. **Engenheiro responsável:** José Eduardo Marques.
