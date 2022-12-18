import { Component, OnInit, ViewEncapsulation } from '@angular/core';

// import Swiper core and required modules
import SwiperCore, {
  EffectFade,
  Autoplay,
  Pagination,
  Navigation,
  SwiperOptions,
} from 'swiper';

// install Swiper modules
SwiperCore.use([EffectFade, Autoplay, Pagination, Navigation]);

@Component({
  selector: 'app-about-srilankan-cargo',
  templateUrl: './about-srilankan-cargo.component.html',
  styleUrls: ['./about-srilankan-cargo.component.scss'],
  encapsulation: ViewEncapsulation.None
})

export class AboutSrilankanCargoComponent implements OnInit {
  /*---news hightligt banner data---*/
  newsHighlightItems = [
    {
      news_id: '1',
      news_title: 'Our Story',
      news_desc:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.',
      news_image: '/assets/images/about-srilankan-cargo/find-out-more/img-1.png',
    },
    {
      news_id: '2',
      news_title: 'Our Fleet',
      news_desc:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.',
      news_image: '/assets/images/about-srilankan-cargo/find-out-more/img-2.png',
    },
    {
      news_id: '3',
      news_title: 'Our Network',
      news_desc:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.',
      news_image: '/assets/images/about-srilankan-cargo/find-out-more/img-3.png',
    }
  ];

  /*---News Highlight banner config---*/
  newsHightlightBannerConfig: SwiperOptions = {
    spaceBetween: 30,
    pagination: false,
    navigation: true,
    breakpoints: {
      // 320:{
      //   slidesPerView: 2,
      // },
      // 425:{
      //   slidesPerView: 2,
      // },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  };

  constructor() {}

  ngOnInit(): void {}
}
