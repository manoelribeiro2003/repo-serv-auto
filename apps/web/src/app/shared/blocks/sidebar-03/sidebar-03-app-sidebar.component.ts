import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { provideIcons } from '@ng-icons/core';
import { lucideGalleryVerticalEnd } from '@ng-icons/lucide';

import { ZardSidebarImports } from '@/shared/components/sidebar/sidebar.imports';

import { routes } from '../../../app.routes';
import { getSidebarNavigation } from '@/shared/utils/navigation/navigation';

@Component({
  selector: 'lib-sidebar-03-app-sidebar',
  standalone: true,
  imports: [...ZardSidebarImports, RouterLink, RouterLinkActive],
  viewProviders: [
    provideIcons({
      lucideGalleryVerticalEnd,
    }),
  ],
  templateUrl: './sidebar-03-app-sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'contents',
  },
})
export class Sidebar03AppSidebarComponent {
  protected readonly navMain = getSidebarNavigation(routes);
}
