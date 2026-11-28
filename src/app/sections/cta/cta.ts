import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-cta',
  imports: [Reveal],
  templateUrl: './cta.html',
  styleUrl: './cta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Cta {}
