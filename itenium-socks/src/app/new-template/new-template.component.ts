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
}
