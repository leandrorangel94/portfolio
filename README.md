# Portfolio — Leandro Rangel

Portfólio pessoal em Angular, inspirado no template [responsive-portfolio-website-Alexa](https://github.com/bedimcode/responsive-portfolio-website-Alexa) (Bedimcode), com o conteúdo baseado no meu perfil do LinkedIn.

## Tecnologias

- Angular (standalone, signals, `OnPush`, control flow `@if`/`@for`, `animate.enter`/`animate.leave`) + TypeScript
- SCSS (estilos globais com variáveis HSL e tema claro/escuro)
- [Swiper](https://swiperjs.com/) — carrossel de projetos
- [Unicons](https://iconscout.com/unicons) — ícones (CDN)
- [Poppins](https://fonts.google.com/specimen/Poppins) — fonte (Google Fonts)

## Pré-requisitos

- Node.js 20+ e npm

## Instalação e execução

```bash
npm install
npm start          # http://localhost:4200
npm run build      # saída em dist/portfolio
```

## Estrutura de pastas

```
src/
├── index.html                 # fontes e ícones (CDN), metadados
├── styles.scss                # entrada dos estilos globais
├── styles/                    # _tokens (cores/tema), _base, _utilities, _animations, _mixins
└── app/
    ├── app.ts / app.html      # raiz: monta header, seções, footer
    ├── core/                  # ThemeService, ScrollService, NAV_ITEMS
    ├── data/                  # portfolio.data.ts (TODO o conteúdo) e models.ts
    ├── shared/                # diretiva Reveal (animação de entrada) e SectionTitle
    ├── layout/                # header, footer, scroll-top
    └── sections/              # home, about, skills, qualification, services, portfolio, cta, contact
public/assets/
├── Leandro-Rangel-CV.pdf      # CV para download
└── img/perfil.png             # foto sem fundo (blob da home)
```

## Personalização

- **Conteúdo**: `src/app/data/portfolio.data.ts` (perfil, skills, experiência, formação, serviços, projetos).
- **Projetos**: adicione itens em `PROJECTS` (`title`, `description`, `tags`, `url`, `image` opcional).
- **Cor**: altere `--hue-color` em `src/styles.scss` (Roxo 250 · Verde 142 · Azul 230 · Rosa 340).
- **Foto**: `public/assets/img/perfil.png` (PNG sem fundo) aparece no blob da seção inicial; para trocar, substitua o arquivo.
- **Formulário de contato**: não há back-end; ele abre o cliente de e-mail (`mailto:`).

## Documentação

Veja [docs/arquitetura.md](docs/arquitetura.md) e [docs/setup.md](docs/setup.md).
