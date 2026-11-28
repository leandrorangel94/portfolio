import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { EDUCATION, EXPERIENCE } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

type Tab = 'experience' | 'education';

@Component({
  selector: 'app-qualification',
  imports: [Reveal, SectionTitle],
  templateUrl: './qualification.html',
  styleUrl: './qualification.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Qualification {
  protected readonly tabs: readonly { id: Tab; label: string; icon: string }[] = [
    { id: 'experience', label: 'Experiência', icon: 'uil-briefcase-alt' },
    { id: 'education', label: 'Formação', icon: 'uil-graduation-cap' },
  ];
  protected readonly active = signal<Tab>('experience');
  protected readonly items = computed(() =>
    this.active() === 'experience' ? EXPERIENCE : EDUCATION,
  );
}
