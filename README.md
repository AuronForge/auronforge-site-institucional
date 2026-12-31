# AuronForge — Site Institucional

![React](https://img.shields.io/badge/React-19.x-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.x-646cff?logo=vite&logoColor=white)
![Design System](https://img.shields.io/badge/Design%20System-0.6.0-1e40af)
[![Main Release](https://github.com/AuronForge/auronforge-site-institucional/actions/workflows/main-release.yml/badge.svg)](https://github.com/AuronForge/auronforge-site-institucional/actions/workflows/main-release.yml)

[![Site em produção](https://img.shields.io/badge/Site%20Institucional-produ%C3%A7%C3%A3o-101419?logo=vercel&logoColor=white)](https://auronforge-site-institucional.vercel.app/)
[![AuronForge Design System](https://img.shields.io/badge/Design%20System-docs-6d28d9)](https://auronforge-design-system.vercel.app/)

Site institucional oficial da **AuronForge** para apresentar a empresa, a equipe, os serviços, o processo de trabalho e o portfólio de produtos e entregas. Implementado em **React 19**, **TypeScript** e **Vite**, consumindo o **`@auronforge/design-system`** com publicação contínua na **Vercel**.

[Decisões e Conteúdo](docs/site-institucional.md) · [Site em Produção](https://auronforge-site-institucional.vercel.app/) · [Design System](https://auronforge-design-system.vercel.app/) · [GitHub AuronForge](https://github.com/AuronForge)

---

## 🎯 Sobre o Projeto

O **Site Institucional da AuronForge** concentra a presença digital da empresa com foco em clareza editorial, identidade visual consistente e acessibilidade, reunindo:

- 🏢 **Apresentação da Empresa e Equipe** — proposta da AuronForge e trajetórias profissionais dos sócios, aplicadas com o pacote oficial de marca em `public/brand/`
- 🛠️ **Quatro Frentes de Serviço** — Software e plataformas web, Hardware e IoT (com impressão 3D para prototipagem — em breve), Sistemas embarcados e Experiências interativas
- 📦 **Portfólio em Grade 2×2** — seção `#projetos` apresentando produtos próprios, entregas para clientes e iniciativas em desenvolvimento, preservando as âncoras `#produtos` e `#entregas`
- 🎨 **Identidade Unificada via Design System** — adoção do `@auronforge/design-system@0.6.0` com superfícies semânticas (`dark`, `light`, `petrol` e `ice`) e tokens `--af-*`
- ♿ **Acessibilidade e Privacidade** — navegação por âncoras, `SkipLink`, menu móvel operável por teclado (fechamento via `Escape` e transferência de foco ao destino) e zero coleta ou armazenamento de dados de visitantes

### Portfólio Apresentado

| Projeto                      | Categoria                    |   Status    | Referência                                                                                                                      |
| ---------------------------- | ---------------------------- | :---------: | ------------------------------------------------------------------------------------------------------------------------------- |
| **PastorApp**                | Produto próprio              | Em produção | Apresentação institucional com capturas de demonstração (o cadastro operacional permanece em seu próprio domínio)               |
| **Praxis Engenharia**        | Site institucional (cliente) | Em produção | [site-praxis-engenharia.vercel.app](https://site-praxis-engenharia.vercel.app/)                                                 |
| **AuronForge Design System** | Produto próprio              | Em produção | [Documentação](https://auronforge-design-system.vercel.app/) · [GitHub](https://github.com/AuronForge/auronforge-design-system) |
| **AuronForge AI Hub**        | Iniciativa própria           |  Em breve   | Prévia oficial com destaques de **Meta-Harness**, **Squad híbrida** e **Plataforma de publicação**                              |

---

## 🚀 Tecnologias

- **React**: v19.2.x _(interface declarativa da landing page e componentes)_
- **TypeScript**: v5.9.x _(tipagem estática estrita com `tsc -b`)_
- **@auronforge/design-system**: v0.6.0 _(tokens CSS `--af-*`, superfícies `data-tone` e componentes React 19 empacotados em `vendor/`)_
- **Vite**: v7.3.x _(servidor de desenvolvimento e build de produção)_
- **Jest & Testing Library**: v29.x / v16.x _(suíte unitária em `jsdom` com cobertura mínima de `80%`)_
- **MUI & Emotion**: v7.3.x / v11.14.x _(sustentam os componentes legados e tema em `src/shared/`, exercitados pelas suítes Jest; o Bootstrap foi removido dos manifestos)_
- **Playwright**: v1.57.0 _(ferramenta isolada em `tools/production-captures/` para captura automatizada de telas públicas)_

---

## ⚙️ Instalação e Execução

### Pré-requisitos

- **Node.js**: `22.x`
- **npm**: `10+`
- **Git**

### Executando Localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/AuronForge/auronforge-site-institucional.git
   cd auronforge-site-institucional
   ```

2. Instale as dependências com o lockfile íntegro:

   ```bash
   npm ci
   ```

3. Inicie o ambiente desejado:

   ```bash
   # Servidor de desenvolvimento (Vite)
   npm run dev

   # Build de produção seguido de prévia local
   npm run build
   npm run preview
   ```

### Integração com o AuronForge Design System

O site consome `@auronforge/design-system@0.6.0` a partir do arquivo local [`vendor/auronforge-design-system-0.6.0.tgz`](vendor/auronforge-design-system-0.6.0.tgz), empacotado da tag `v0.6.0` com Node 22 (`npm run build:lib` e `npm pack`). O `package-lock.json` fixa a integridade do pacote e o `npm ci` resolve a dependência diretamente a partir do checkout.

- O ponto de entrada importa `styles.css` uma única vez. O `PageShell` delimita o tema e disponibiliza o link para pular ao conteúdo (`SkipLink`). Cada seção utiliza o tom definido por `data-tone`.
- O hero utiliza `Button` e `ActionGroup`, mantendo a composição local da faixa inferior.
- `Section` e `SectionHeader` estruturam apresentação, equipe, serviços, projetos e contato; equipe e projetos utilizam `Badge`, e os destaques dos projetos utilizam `BulletList`, preservando as mídias e o `PastorAppShowcase`.
- `PillarGrid` apresenta as quatro frentes de serviço e `TimelineSection` exibe as cinco etapas do processo. Os quatro canais utilizam `ContactItem` inline para preservar os grupos de links.
- `SiteFooter` compõe o rodapé, enquanto o cabeçalho local controla a abertura do menu móvel, o fechamento por `Escape` e o foco no destino de cada âncora.

**Atualização de versão do Design System:**

```bash
# Gere o pacote da nova tag no repositório do Design System, salve em vendor/ e instale:
npm install ./vendor/auronforge-design-system-<versão>.tgz
```

> O ponto de reversão anterior à adoção do Design System é o commit `fb17c2f`. Para restaurar o estado anterior, reverta em conjunto os commits da integração (JSX, CSS, manifestos e `vendor/`).

---

## 📦 Dependências de Qualidade de Código

### 🔍 Linter

- **ESLint 9** → Linting para TypeScript (`typescript-eslint`), React Hooks (`eslint-plugin-react-hooks`) e React Refresh (`eslint-plugin-react-refresh`).

### 🎨 Formatador

- **Prettier 3** → Formatação automática padronizada em `.prettierrc.json` para arquivos TypeScript, JavaScript, CSS, JSON, Markdown, YAML e HTML.

### 🧪 Testes & Cobertura

- **Jest + ts-jest + Testing Library** → Suíte unitária em `jsdom` com cobertura mínima configurada em **80%** para `branches`, `functions`, `lines` e `statements` (`jest.config.cjs`).

### 🪝 Git Hooks

- **Husky** → Execução automática dos hooks locais `pre-commit` e `commit-msg`.
- **Lint-Staged** → Aplica `eslint --fix` e `prettier --write` nos arquivos alterados e executa `npm run test:coverage` antes do commit.
- **Commitlint** → Valida mensagens de commit conforme `@commitlint/config-conventional`.

---

## 📖 Scripts Úteis

- `npm run dev` → inicia o servidor Vite de desenvolvimento.
- `npm run build` → executa a checagem de tipos (`tsc -b`) e gera o build de produção em `dist/`.
- `npm run preview` → serve localmente o build compilado para inspeção.

### 🔍 Lint & Tipagem

- `npm run lint` → executa o ESLint em todo o projeto.
- `npm run lint:fix` → corrige automaticamente problemas reportados pelo ESLint.
- `npm run typecheck` → valida os tipos TypeScript via `tsc -b`.

### 🎨 Prettier

- `npm run format` → formata todos os arquivos do repositório com Prettier.

### 🧪 Testes & Cobertura

- `npm test` → executa a suíte de testes unitários no Jest.
- `npm run test:coverage` → executa os testes com relatório de cobertura e valida os limiares mínimos de 80%.

### 🪝 Hooks & Commits

- `npm run prepare` → instala e inicializa os hooks do Husky.
- `npm run commitlint` → valida a mensagem de commit no padrão Conventional Commits.

---

## 📄 Convenção de Commits

Este projeto segue estritamente o padrão **[Conventional Commits](https://www.conventionalcommits.org/)** (validado automaticamente pelo Commitlint no hook `commit-msg`). Exemplos:

- `feat: adicionar AuronForge Design System e AI Hub em projetos`
- `fix: atualizar favicon para o símbolo colorido oficial da marca`
- `docs: padronizar README conforme o AuronForge Design System`
- `chore(site): atualizar capturas das páginas públicas`

---

## 🛠 Estrutura do Projeto

```text
auronforge-site-institucional/
 ├── .github/
 │   └── workflows/
 │       ├── feature.yml               # Build, lint, typecheck, testes e auto-PR feature/* -> develop
 │       ├── pr-to-develop.yml         # Validação da tag de versão no PR para develop
 │       ├── develop-merged.yml        # Auto-PR develop -> main quando a versão ainda não possui tag
 │       ├── main-release.yml          # Build, testes e criação automática da Git Tag vX.Y.Z
 │       └── capture-production.yml    # Captura isolada de páginas públicas com Playwright (manual)
 ├── .husky/                           # Hooks Git (lint-staged e commitlint)
 ├── docs/
 │   └── site-institucional.md         # Decisões de conteúdo, fontes, mídias e limites da proposta
 ├── public/
 │   ├── brand/                        # Logos vetoriais, favicon colorido e imagem de compartilhamento
 │   ├── captures/                     # Capturas das páginas públicas e manifestos de proveniência
 │   └── team/                         # Fotografias originais dos integrantes da equipe
 ├── src/
 │   ├── components/
 │   │   └── PastorAppShowcase.tsx     # Composição visual de demonstração do PastorApp
 │   ├── pages/
 │   │   ├── LandingPage.tsx           # Conteúdo institucional, seções e navegação responsiva
 │   │   └── institutional.css         # Estilos locais e aplicação da identidade visual
 │   ├── shared/                       # Componentes e tema da base anterior exercitados pelo Jest
 │   ├── App.tsx                       # Componente raiz da aplicação
 │   └── main.tsx                      # Ponto de entrada React + importação do Design System
 ├── tools/
 │   └── production-captures/          # Utilitário isolado (Playwright) para atualizar capturas
 ├── vendor/
 │   └── auronforge-design-system-0.6.0.tgz  # Pacote local versionado do Design System
 ├── commitlint.config.cjs             # Regras de validação Conventional Commits
 ├── eslint.config.js                  # Configuração do ESLint 9
 ├── index.html                        # Metadados SEO, Open Graph e favicon oficial colorido
 ├── jest.config.cjs                   # Configuração do Jest e thresholds de cobertura (>= 80%)
 ├── lint-staged.config.cjs            # Checks automáticos em arquivos staged no pre-commit
 ├── package.json                      # Manifesto, dependências e scripts npm
 └── vite.config.ts                    # Configuração do Vite
```

---

## 🔄 Integração Contínua, GitFlow & Publicação (Vercel)

A automação do repositório está organizada nos workflows em [`.github/workflows/`](.github/workflows/):

1. **[`feature.yml`](.github/workflows/feature.yml)** — Disparado em pushes para `feature/**`:
   - Executa `npm ci`, `npm run build`, `npm run lint`, `npm run typecheck` e `npm run test:coverage`.
   - Abre automaticamente o Pull Request da branch `feature/*` para `develop` quando ainda não existe um PR aberto.

2. **[`pr-to-develop.yml`](.github/workflows/pr-to-develop.yml)** — Disparado em PRs direcionados à `develop`:
   - Lê a versão em `package.json`, verifica se a Git Tag `vX.Y.Z` já existe e publica um comentário de status no PR.

3. **[`develop-merged.yml`](.github/workflows/develop-merged.yml)** — Disparado após merge em `develop`:
   - Caso a tag correspondente à versão de `package.json` ainda não exista, cria automaticamente o Pull Request `develop` → `main` (`release: prepare vX.Y.Z`).

4. **[`main-release.yml`](.github/workflows/main-release.yml)** — Disparado em PRs e pushes em `main`:
   - Reexecuta build, lint, typecheck e testes com cobertura; no push em `main`, cria e envia automaticamente a Git Tag anotada `vX.Y.Z`.

5. **[`capture-production.yml`](.github/workflows/capture-production.yml)** — Acionável manualmente (`workflow_dispatch`) em branches `feature/*`:
   - Utiliza Playwright isolado em `tools/production-captures/` para atualizar capturas públicas em `public/captures/` sem submeter formulários.

> **Publicação na Vercel:** a prévia gerada para cada entrega deve ser validada visualmente e funcionalmente antes da promoção para o endereço de produção.

---

## 🤝 Contribuições

Para contribuir com o **Site Institucional da AuronForge**:

1. Sincronize a branch `develop` (`git checkout develop && git pull origin develop`)
2. Crie uma branch para sua entrega (`git checkout -b feature/sua-entrega`)
3. Realize seus commits seguindo **Conventional Commits**
4. Valide localmente build, lint, tipos e cobertura:

   ```bash
   npm run lint
   npm run typecheck
   npm run test:coverage
   npm run build
   ```

5. Envie a branch (`git push -u origin feature/sua-entrega`) — o workflow `feature.yml` validará o pipeline e abrirá automaticamente o Pull Request para `develop`

### Resumo dos Padrões

- ✅ Consumir tokens e componentes do `@auronforge/design-system` preservando as superfícies `data-tone`
- ✅ Manter testes unitários passando com cobertura mínima de **80%** em todas as métricas
- ✅ Validar acessibilidade de navegação por teclado, foco visível e textos alternativos das mídias
- ✅ Seguir Conventional Commits, ESLint e Prettier obrigatórios (validados via Husky + lint-staged)
- ✅ Validar a prévia da Vercel antes de promover qualquer alteração para `main`

---

## 👨‍💻 Equipe de Desenvolvimento

**José Eduardo Trindade E Marques**  
_Arquiteto de Software & Tech Lead_  
Empresa: **AuronForge** 🚀  
Email: <edu.temarques@gmail.com>  
LinkedIn: [linkedin.com/in/edu-marques29](https://www.linkedin.com/in/edu-marques29/)

---
