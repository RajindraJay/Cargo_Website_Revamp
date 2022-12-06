import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MasterPageComponent } from './master-page/master-page.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LatestNewsbarComponent } from './components/latest-newsbar/latest-newsbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import { FloatingButtonComponent } from './components/floating-button/floating-button.component';
import { MatIconModule } from '@angular/material/icon';
import { HomeComponent } from './pages/home/home.component';
import { SwiperModule } from 'swiper/angular';
import { MainCaroselItemComponent } from './components/slide-items/main-carosel-item/main-carosel-item.component';

@NgModule({
  declarations: [
    AppComponent,
    MasterPageComponent,
    NavbarComponent,
    LatestNewsbarComponent,
    FooterComponent,
    FloatingButtonComponent,
    HomeComponent,
    MainCaroselItemComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    SwiperModule
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
