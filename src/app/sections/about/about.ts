import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COMPANIES_COUNT, PROFILE, SKILLS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

const MS_PER_YEAR = 365.25 * 24 * 3600 * 1000;

@Component({
  selector: 'app-about',
  imports: [Reveal, SectionTitle],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  protected readonly profile = PROFILE;
  protected readonly stats = [
    {
      value: `${Math.max(1, Math.floor((Date.now() - PROFILE.devSince.getTime()) / MS_PER_YEAR))}+`,
      label: ['Anos de', 'experiência'],
    },
    { value: String(COMPANIES_COUNT), label: ['Empresas', 'atuadas'] },
    {
      value: String(new Set(SKILLS.flatMap((group) => group.items)).size),
      label: ['Tecnologias', 'e práticas'],
    },
  ];
}
