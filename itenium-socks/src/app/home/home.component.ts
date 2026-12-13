import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeroComponent } from './hero.component';
import { GiftsComponent } from './gifts.component';
import { FooterComponent } from '../layout/footer.component';
import { SockReviewsComponent } from '../socks/sock-reviews.component';
import { LatestSocksComponent } from './latest-socks.component';

@Component({
  selector: 'app-root',
  imports: [
    HeroComponent,
    GiftsComponent,
    FooterComponent,
    SockReviewsComponent,
    LatestSocksComponent,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './home.component.html'
})
export class HomeComponent {}
