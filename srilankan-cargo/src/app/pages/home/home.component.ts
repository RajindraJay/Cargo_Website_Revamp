import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { SwiperComponent } from 'swiper/angular';

// import Swiper core and required modules
import SwiperCore, {
  EffectFade,
  Autoplay,
  Pagination,
  Navigation,
  SwiperOptions,
} from 'swiper';
import { auto } from '@popperjs/core';

import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit {
  /*----Main Carosel Items---------*/
  mainCaroselItems = [
    {
      id: 1,
      title: 'Title 1 Offline',
      content:
        'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      image: '/assets/images/main-carousel/img-1.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: 'd-none',
    },
    {
      id: 2,
      title: 'Title 2',
      content:
        'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      image: '/assets/images/main-carousel/img-2.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: '',
    },
    {
      id: 3,
      title: 'Title 3',
      content:
        'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      image: '/assets/images/main-carousel/img-3.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: '',
    },
  ];

  /*----Main Carosel Configurations-------*/
  mainCarouselConfig: SwiperOptions = {
    spaceBetween: 30,
    effect: 'fade',
    centeredSlides: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
    pagination: {
      clickable: true,
    },
    navigation: true,
  };

  /*------Booking widget dynamic data----*/
  booking_widget_data = [
    {
      id: 1,
      widgetbtn_icon: 'bi bi-card-text',
      widgetbtn_name: 'Request Quote',
      widgetbtn_mobile: 'Request',
    },
    {
      id: 2,
      widgetbtn_icon: 'bi bi-hand-index',
      widgetbtn_name: 'Book Now',
      widgetbtn_mobile: 'Book',
    },
    {
      id: 3,
      widgetbtn_icon: 'bi bi-globe-americas',
      widgetbtn_name: 'Track Shipment',
      widgetbtn_mobile: 'Track',
    },
  ];

  /*------Flight Shedule bar Contnet Data----*/
  shedule_bar_data = [
    {
      id: 1,
      shedule_title: 'Flight Schedule O',
      shedule_btnTxt: 'Find Schedule O',
      shedule_btnUrl: '#',
    },
  ];

  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP006',
    CompoentList: ['COM009','COM014','COM013'],
    LanguageCode: 'CLG001',
  };

  constructor(private contentService: ContentServices) {}

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.mainCaroselItems = JSON.parse(result[0].subComponent);
      this.booking_widget_data = JSON.parse(result[1].subComponent);
      this.shedule_bar_data = JSON.parse(result[2].subComponent);
    });
  }
}
