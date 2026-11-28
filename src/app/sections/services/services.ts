import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { SERVICES } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-services',
  imports: [Reveal, SectionTitle],
  templateUrl: './services.html',
  styleUrl: './services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'close()' },
})
export class Services {
  protected readonly services = SERVICES;
  private readonly openIndex = signal<number | null>(null);
  protected readonly selected = computed(() => {
    const index = this.openIndex();
    return index === null ? null : this.services[index];
  });

  protected open(index: number): void {
    this.openIndex.set(index);
  }

  protected close(): void {
    this.openIndex.set(null);
  }
}
