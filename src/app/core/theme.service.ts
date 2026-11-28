import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'portfolio-theme';

/** Tema claro/escuro: aplica a classe `dark-theme` no `body` e lembra a escolha do usuário. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isDark = signal(this.initialTheme());

  readonly dark = this.isDark.asReadonly();

  constructor() {
    effect(() => this.document.body.classList.toggle('dark-theme', this.isDark()));
  }

  toggle(): void {
    this.isDark.update((dark) => !dark);
    try {
      localStorage.setItem(STORAGE_KEY, this.isDark() ? 'dark' : 'light');
    } catch {
      // armazenamento indisponível (modo privado etc.): a escolha vale só para a sessão
    }
  }

  private initialTheme(): boolean {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved === 'dark';
    } catch {
      // ignora e usa a preferência do sistema
    }
    return this.document.defaultView?.matchMedia('(prefers-color-scheme: dark)').matches ?? false;
  }
}
