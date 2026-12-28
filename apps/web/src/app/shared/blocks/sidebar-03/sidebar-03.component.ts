import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ZardBreadcrumbImports } from '@/shared/components/breadcrumb/breadcrumb.imports';
import { ZardSeparatorComponent } from '@/shared/components/separator/separator.component';
import { ZardSidebarImports } from '@/shared/components/sidebar/sidebar.imports';

import { Sidebar03AppSidebarComponent } from './sidebar-03-app-sidebar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'lib-sidebar-03',
  standalone: true,
  imports: [
    ...ZardSidebarImports,
    ...ZardBreadcrumbImports,
    ZardSeparatorComponent,
    Sidebar03AppSidebarComponent,
    RouterOutlet,
  ],
  templateUrl: './sidebar-03.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar03Component {}
