import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE, SOCIALS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-home',
  imports: [Reveal],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly profile = PROFILE;
  protected readonly socials = SOCIALS;
}
