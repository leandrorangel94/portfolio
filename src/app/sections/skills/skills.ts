import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SKILLS } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-skills',
  imports: [Reveal, SectionTitle],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly groups = SKILLS;
  /** Índice do grupo aberto (`-1` = todos fechados). */
  protected readonly openIndex = signal(0);

  protected toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? -1 : index));
  }
}
