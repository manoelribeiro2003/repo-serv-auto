import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { NgIcon } from '@ng-icons/core';

import { ZardButtonComponent } from '@/shared/components/button';
import { ZardCardImports } from '@/shared/components/card';

import { routes } from '../app.routes';
import { getHomeAutomations } from '@/shared/utils/navigation/navigation';

@Component({
  selector: 'app-home',
  imports: [ZardCardImports, ZardButtonComponent, NgIcon, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  protected readonly automations = getHomeAutomations(routes);
}
