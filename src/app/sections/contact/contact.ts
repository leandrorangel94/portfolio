import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { Reveal } from '../../shared/reveal/reveal';
import { SectionTitle } from '../../shared/section-title/section-title';

@Component({
  selector: 'app-contact',
  imports: [Reveal, SectionTitle],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly profile = PROFILE;
  protected readonly whatsappUrl = `https://wa.me/${PROFILE.phoneLink}`;

  /** Sem back-end: abre o cliente de e-mail com a mensagem preenchida. */
  protected send(event: SubmitEvent): void {
    event.preventDefault();
    const data = new FormData(event.target as HTMLFormElement);
    const subject = `Contato pelo portfólio — ${data.get('name')}`;
    const body = `${data.get('message')}\n\n${data.get('name')} <${data.get('email')}>`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
