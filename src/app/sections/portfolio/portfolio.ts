import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import Swiper from 'swiper';
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { PROJECTS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-portfolio',
  imports: [Reveal, SectionTitle],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
  // O Swiper cria elementos (bolinhas de paginação) fora do template: sem encapsulamento.
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portfolio {
  protected readonly projects = PROJECTS;

  private readonly carousel = viewChild.required<ElementRef<HTMLElement>>('carousel');
  private readonly prev = viewChild.required<ElementRef<HTMLElement>>('prev');
  private readonly next = viewChild.required<ElementRef<HTMLElement>>('next');
  private readonly pagination = viewChild.required<ElementRef<HTMLElement>>('pagination');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const swiper = new Swiper(this.carousel().nativeElement, {
        modules: [Navigation, Pagination, Keyboard, A11y],
        spaceBetween: 32,
        grabCursor: true,
        keyboard: true,
        pagination: { el: this.pagination().nativeElement, clickable: true },
        navigation: { prevEl: this.prev().nativeElement, nextEl: this.next().nativeElement },
      });
      destroyRef.onDestroy(() => swiper.destroy());
    });
  }
}
