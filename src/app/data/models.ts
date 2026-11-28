export interface SocialLink {
  readonly label: string;
  readonly icon: string;
  readonly url: string;
}

export interface SkillGroup {
  readonly title: string;
  readonly subtitle: string;
  readonly icon: string;
  readonly items: readonly string[];
}

export interface TimelineItem {
  readonly title: string;
  readonly place: string;
  readonly period: string;
}

export interface Service {
  readonly title: string;
  readonly icon: string;
  readonly points: readonly string[];
}

export interface Project {
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly url: string;
  /** Link de demonstração online (opcional). */
  readonly demo?: string;
  /** Imagem de capa em `public/` (opcional). */
  readonly image?: string;
}
