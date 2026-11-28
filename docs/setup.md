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

## Deploy

O build gera arquivos estáticos (`dist/portfolio/browser`), publicáveis em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel etc.). Em subcaminhos (ex.: GitHub Pages), ajuste com `ng build --base-href /portfolio/`.
