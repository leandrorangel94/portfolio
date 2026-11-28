export interface NavItem {
  readonly id: string;
  readonly label: string;
  readonly icon: string;
}

/** Seções do menu: o `id` deve existir no template da seção correspondente. */
export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Início', icon: 'uil-estate' },
  { id: 'about', label: 'Sobre', icon: 'uil-user' },
  { id: 'skills', label: 'Skills', icon: 'uil-file-alt' },
  { id: 'services', label: 'Serviços', icon: 'uil-briefcase-alt' },
  { id: 'portfolio', label: 'Projetos', icon: 'uil-scenery' },
  { id: 'contact', label: 'Contato', icon: 'uil-message' },
];
