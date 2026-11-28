# Arquitetura

SPA sem rotas. O componente raiz `App` apenas compõe `Header`, as seções, `Footer` e `ScrollTop`. Todos os componentes são standalone, com `ChangeDetectionStrategy.OnPush`, estado em `signal`s e injeção via `inject()`.

## Pastas (`src/app`)

| Pasta       | Conteúdo                                                                                                             |
| ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `core/`     | `ThemeService` (tema claro/escuro), `ScrollService` (rolagem, progresso, seção ativa) e `NAV_ITEMS` (itens do menu). |
| `data/`     | `portfolio.data.ts` (fonte única de conteúdo) e `models.ts` (interfaces).                                            |
| `shared/`   | `Reveal` (diretiva de animação ao rolar) e `SectionTitle`.                                                           |
| `layout/`   | `header`, `footer`, `scroll-top`.                                                                                    |
| `sections/` | Uma pasta por seção, cada uma com `.ts`, `.html` e `.scss` próprios.                                                 |

## Serviços

- **ThemeService**: aplica `dark-theme` no `body`; persiste em `localStorage` (`portfolio-theme`) só quando o usuário alterna; sem escolha salva usa `prefers-color-scheme`.
- **ScrollService**: um listener passivo de `scroll` (1 atualização por frame) calcula `scrolled`, `showScrollTop` e `progress`; um `IntersectionObserver` define `activeSection`.

## Estilos

`styles.scss` carrega parciais de `src/styles/` (tokens e tema, base, utilitários como `.container`, `.button`, `.tag`, animações). Cada componente tem seu SCSS com encapsulamento; breakpoints via mixin `up(sm|md|lg)` (568/768/1024px) e `xs-only` (≤350px), sempre mobile-first. O componente `Portfolio` usa `ViewEncapsulation.None` porque o Swiper cria elementos fora do template.

## Animações

- **Entrada ao rolar**: diretiva `appReveal` (`up`, `left`, `right`, `zoom`) com `[revealDelay]` para escalonar; usa `IntersectionObserver` e transições CSS.
- **Montagem/desmontagem**: `animate.enter` / `animate.leave` do Angular no modal de serviços e nos itens da linha do tempo ao trocar de aba.
- **CSS**: accordion de skills (`grid-template-rows`), gaveta do menu mobile, sublinhado do link ativo, barra de progresso de rolagem, hover em botões/cards e flutuação do blob.
- Tudo é desativado com `prefers-reduced-motion: reduce`.

## Comportamentos

- Menu: barra inferior no celular, topo a partir de 768px.
- Skills: accordion; Trajetória: abas Experiência/Formação com linha do tempo (alternada a partir de 768px).
- Serviços: modal (fecha com `Esc` ou clique fora). Projetos: carrossel Swiper (teclado, paginação; setas a partir de 1024px).
- Contato: monta um link `mailto:` com os dados do formulário.
