import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NAV_ITEMS } from '../../core/navigation';
import { PROFILE, SOCIALS } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly profile = PROFILE;
  protected readonly socials = SOCIALS;
  protected readonly links = NAV_ITEMS.filter(
    (item) => item.id !== 'home' && item.id !== 'contact',
  );
  protected readonly year = new Date().getFullYear();
}
