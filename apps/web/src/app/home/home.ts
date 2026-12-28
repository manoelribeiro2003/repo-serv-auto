import { ZardButtonComponent } from '@/shared/components/button';
import { ZardCardImports } from '@/shared/components/card';
import { Component } from '@angular/core';
import { NgIcon } from '@ng-icons/core';

@Component({
  imports: [ZardCardImports, ZardButtonComponent, NgIcon],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  readonly featureName = 'Scheduled reports';
}
