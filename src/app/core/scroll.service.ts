import { DOCUMENT } from '@angular/common';
import { afterNextRender, computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { NAV_ITEMS } from './navigation';

const HEADER_SCROLLED_AT = 80;
const SCROLL_TOP_SHOWN_AT = 560;

/** Estado derivado da rolagem: header, botão "topo", progresso e seção ativa do menu. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly scrollY = signal(0);

  readonly progress = signal(0);
  readonly activeSection = signal<string>(NAV_ITEMS[0].id);
  readonly scrolled = computed(() => this.scrollY() >= HEADER_SCROLLED_AT);
  readonly showScrollTop = computed(() => this.scrollY() >= SCROLL_TOP_SHOWN_AT);

  constructor() {
    afterNextRender(() => {
      this.trackScroll();
      this.trackActiveSection();
    });
  }

  /** Atualiza no máximo uma vez por frame, com listener passivo. */
  private trackScroll(): void {
    const win = this.document.defaultView;
    if (!win) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = this.document.documentElement.scrollHeight - win.innerHeight;
      this.scrollY.set(win.scrollY);
      this.progress.set(max > 0 ? Math.min(1, win.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = win.requestAnimationFrame(update);
    };

    win.addEventListener('scroll', onScroll, { passive: true });
    update();
    this.destroyRef.onDestroy(() => {
      win.removeEventListener('scroll', onScroll);
      win.cancelAnimationFrame(frame);
    });
  }

  /** A seção ativa é a que cruza a faixa central da tela. */
  private trackActiveSection(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.activeSection.set(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    for (const { id } of NAV_ITEMS) {
      const section = this.document.getElementById(id);
      if (section) observer.observe(section);
    }
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
