import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NAV_ITEMS } from '../../core/navigation';
import { ScrollService } from '../../core/scroll.service';
import { ThemeService } from '../../core/theme.service';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  protected readonly scroll = inject(ScrollService);
  protected readonly theme = inject(ThemeService);
  protected readonly items = NAV_ITEMS;
  protected readonly name = PROFILE.firstName;
  protected readonly menuOpen = signal(false);
  protected readonly progressTransform = computed(() => `scaleX(${this.scroll.progress()})`);
}
