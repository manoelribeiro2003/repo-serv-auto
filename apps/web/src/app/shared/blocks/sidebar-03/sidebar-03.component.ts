import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';

import { filter, map, startWith } from 'rxjs';

import { ZardBreadcrumbImports } from '@/shared/components/breadcrumb/breadcrumb.imports';
import { ZardSeparatorComponent } from '@/shared/components/separator/separator.component';
import { ZardSidebarImports } from '@/shared/components/sidebar/sidebar.imports';

import { Sidebar03AppSidebarComponent } from './sidebar-03-app-sidebar.component';
import { BreadcrumbItem, getBreadcrumb } from '@/shared/utils/navigation/navigation';

@Component({
  selector: 'lib-sidebar-03',
  standalone: true,
  imports: [
    ...ZardSidebarImports,
    ...ZardBreadcrumbImports,
    ZardSeparatorComponent,
    Sidebar03AppSidebarComponent,
    RouterOutlet,
    RouterLink,
  ],
  templateUrl: './sidebar-03.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar03Component {
  private readonly router = inject(Router);

  protected readonly breadcrumb = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => getBreadcrumb(this.router.routerState.snapshot.root)),
    ),
    {
      initialValue: [] as BreadcrumbItem[],
    },
  );
}
