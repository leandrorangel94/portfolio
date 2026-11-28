import {
  afterNextRender,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';

export type RevealEffect = 'up' | 'left' | 'right' | 'zoom';

/**
 * Anima o elemento ao entrar na tela (fade + deslocamento).
 * Os estilos ficam em `styles/_animations.scss` e respeitam `prefers-reduced-motion`.
 *
 * Uso: `<div appReveal="left" [revealDelay]="150">`
 */
@Directive({
  selector: '[appReveal]',
  host: {
    class: 'reveal',
    '[class.is-visible]': 'visible()',
    '[attr.data-reveal]': 'effect() || "up"',
    '[style.--reveal-delay]': 'delay() + "ms"',
  },
})
export class Reveal {
  readonly effect = input<RevealEffect | ''>('', { alias: 'appReveal' });
  readonly delay = input(0, { alias: 'revealDelay' });

  protected readonly visible = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          this.visible.set(true);
          observer.disconnect();
        },
        { threshold: 0.12 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
