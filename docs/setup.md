# Setup

## Pré-requisitos

- Node.js 20+ e npm
- Acesso à internet em tempo de execução: fonte Poppins (Google Fonts) e ícones Unicons são carregados por CDN em `src/index.html`.

## Instalação

```bash
npm install
```

## Scripts (`package.json`)

| Comando         | Descrição                                              |
| --------------- | ------------------------------------------------------ |
| `npm start`     | Servidor de desenvolvimento em `http://localhost:4200` |
| `npm run build` | Build de produção em `dist/portfolio`                  |
| `npm run watch` | Build de desenvolvimento em modo watch                 |

## Variáveis de ambiente

Nenhuma.

## Deploy (GitHub Pages)

O workflow `.github/workflows/deploy.yml` publica a cada push na `main`, com `--base-href /portfolio/`. Site: https://leandrorangel94.github.io/portfolio/

Na primeira vez: no GitHub, em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.

Se o repositório for renomeado (ex.: `leandrorangel94.github.io`, que serve na raiz), ajuste o `--base-href` no workflow e as URLs `og:url`/`og:image` em `src/index.html`.
