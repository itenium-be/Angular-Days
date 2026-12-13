import { AsyncPipe } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { SectionComponent } from './section.component';
import { of } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-new-template',
  imports: [
    SectionComponent,
    AsyncPipe,
    RouterLink,
  ],
  templateUrl: './new-template.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    img {
      max-width: 200px;
    }
`
})
export class NewTemplateComponent {
  randomNumber = Math.floor(Math.random() * 10);
  randomBool = Math.random() > 0.5;
  elements = ['❤️', '🥳', '🍀', '✨', '🌈', '🎉'];
  randomObs$ = of(Math.floor(Math.random() * 10));

  status: 'open' | 'closed' = Math.random() > 0.5 ? 'open' : 'closed';

  name = 'Angular';
  user = { roles: { admin: true } };
  code = 'A42';
  numbers = [1, 2, 3, 4, 5, 6];
  today = new Date();
  // Globals are not in template scope: instanceof needs the class exposed on the component
  protected readonly Date = Date;
  missing?: { name: string };
  counter = 0;
  saved = false;

  upper = (strings: TemplateStringsArray, ...values: string[]) =>
    strings.reduce((acc, str, i) => acc + str + (values[i]?.toUpperCase() ?? ''), '');

  // A listener returning false calls preventDefault(): `void save()` in the template discards it
  save() {
    this.saved = true;
    return false;
  }
}
