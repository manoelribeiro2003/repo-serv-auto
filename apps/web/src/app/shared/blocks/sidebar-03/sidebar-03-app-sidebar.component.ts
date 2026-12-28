import { ChangeDetectionStrategy, Component } from '@angular/core';

import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideGalleryVerticalEnd } from '@ng-icons/lucide';

import { ZardSidebarImports } from '@/shared/components/sidebar/sidebar.imports';

interface NavItem {
  readonly title: string;
  readonly url: string;
  readonly isActive?: boolean;
}

interface NavGroup {
  readonly title: string;
  readonly url: string;
  readonly items: readonly NavItem[];
}

@Component({
  selector: 'lib-sidebar-03-app-sidebar',
  standalone: true,
  imports: [...ZardSidebarImports],
  viewProviders: [provideIcons({ lucideGalleryVerticalEnd })],
  templateUrl: './sidebar-03-app-sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
})
export class Sidebar03AppSidebarComponent {
  // This is sample data.
  protected readonly navMain: readonly NavGroup[] = [
    {
      title: 'Engenharia FAB 1',
      url: '#',
      items: [
        { title: 'Alterar cadastro Plastisol', url: '#' },
      ],
    },
    {
      title: 'Matrizaria FAB 3',
      url: '#',
      items: [
        { title: 'Ver matrizes', url: '#' },
        // { title: 'Data Fetching', url: '#', isActive: true },
      ],
    },
  ];
}
