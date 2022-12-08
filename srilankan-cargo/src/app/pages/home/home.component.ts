import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { SwiperComponent } from "swiper/angular";

// import Swiper core and required modules
import SwiperCore, { EffectFade, Autoplay, Pagination, Navigation, SwiperOptions } from "swiper";

// install Swiper modules
SwiperCore.use([Pagination, Navigation]);

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  /*----Main Carosel Items---------*/

  mainCaroselItems = [
    {
      id: 1,
      title: 'Title 1',
      caption: 'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      imgUrl: '/assets/images/main-carousel/img-1.png',
      btnOneDisplay: 'd-none',
    },
    {
      id: 2,
      title: 'Title 2',
      caption: 'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      imgUrl: '/assets/images/main-carousel/img-2.png',
      btnOneDisplay: '',
    },
    {
      id: 3,
      title: 'Title 3',
      caption: 'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      imgUrl: '/assets/images/main-carousel/img-3.png',
      btnOneDisplay: '',
    },
    {
      id: 4,
      title: 'Title 4',
      caption: 'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      imgUrl: '/assets/images/main-carousel/img-4.png',
      btnOneDisplay: '',
    }
  ]

  /*----Main Carosel Configurations-------*/

  mainCarouselConfig : SwiperOptions = {
    spaceBetween:30,
    effect:'fade',
    centeredSlides:true,
    autoplay:{
      delay: 3500,
      disableOnInteraction: false
    },
    pagination: {
      clickable: true
    },
    navigation: true
  }


 

}
