import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './home.component.html'
})
export class HomeComponent {
  public pageTitle = 'Welcome to Star Wars Vehicle Sales';

}
