import { AsyncPipe, NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { SectionComponent } from './section.component';
import { of } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-old-template',
  imports: [
    SectionComponent,
    NgIf,
    NgFor,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault,
    AsyncPipe,
    RouterLink
  ],
  templateUrl: './old-template.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    img {
      max-width: 200px;
    }
`
})
export class OldTemplateComponent {
  randomNumber = Math.floor(Math.random() * 10);
  randomBool = Math.random() > 0.5;
  elements = ['❤️', '🥳', '🍀', '✨', '🌈', '🎉'];
  randomObs$ = of(Math.floor(Math.random() * 10));

  trackElFn(index: number, el: string) {
    console.log('tracking', el);
    return el;
  }
}
