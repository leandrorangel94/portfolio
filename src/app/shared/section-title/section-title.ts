import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Reveal } from '../reveal/reveal';

@Component({
  selector: 'app-section-title',
  hostDirectives: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 class="title">{{ title() }}</h2>
    <span class="subtitle">{{ subtitle() }}</span>
  `,
  styles: `
    :host {
      display: block;
      text-align: center;
      margin-bottom: var(--mb-3);
    }
    .title {
      font-size: var(--h1-font-size);
    }
    .subtitle {
      display: block;
      font-size: var(--small-font-size);
    }
    @media screen and (min-width: 768px) {
      :host {
        margin-bottom: 4rem;
      }
    }
  `,
})
export class SectionTitle {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
}
