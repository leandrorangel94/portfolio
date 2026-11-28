import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScrollService } from '../../core/scroll.service';

@Component({
  selector: 'app-scroll-top',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#home"
      class="scroll-top"
      [class.scroll-top--visible]="scroll.showScrollTop()"
      aria-label="Voltar ao topo"
    >
      <i class="uil uil-arrow-up" aria-hidden="true"></i>
    </a>
  `,
  styles: `
    .scroll-top {
      position: fixed;
      right: 1.5rem;
      bottom: 5rem;
      z-index: var(--z-tooltip);
      display: grid;
      place-items: center;
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 0.5rem;
      background-color: var(--first-color);
      color: #fff;
      font-size: 1.5rem;
      opacity: 0;
      pointer-events: none;
      transform: translateY(1.5rem);
      transition:
        opacity 0.3s,
        transform 0.4s var(--ease-out),
        background-color 0.3s;

      &--visible {
        opacity: 0.85;
        pointer-events: auto;
        transform: none;
      }

      &:hover {
        background-color: var(--first-color-alt);
      }
    }

    @media screen and (min-width: 768px) {
      .scroll-top {
        bottom: 2rem;
      }
    }
  `,
})
export class ScrollTop {
  protected readonly scroll = inject(ScrollService);
}
