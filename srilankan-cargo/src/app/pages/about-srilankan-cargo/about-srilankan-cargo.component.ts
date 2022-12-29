import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ContentServices } from 'src/content.service';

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
  encapsulation: ViewEncapsulation.None,
})
export class AboutSrilankanCargoComponent implements OnInit {
  /*-----Main Banner-----------*/
  mainBannerData = [
    {
      id: '1',
      banner_heading: 'About SriLankan Airlines Offline',
      banner_desc:
        'Launched in 1979, Sri Lanka’s National Carrier is an award winning airline with a solid reputation for service, comfort, safety, reliability, and punctuality.',
      banner_image: '/assets/images/about-srilankan-cargo/intro-image.jpg',
    },
  ];
  /*---news hightligt banner data---*/
  newsHighlightItems = [
    {
      news_id: '1',
      news_title: 'Our Story O',
      news_desc:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.',
      news_image:
        '/assets/images/about-srilankan-cargo/find-out-more/img-1.png',
      news_btnTxt: 'Find Out More',
      news_action: '/srilankan-cargo/about-us/our-story',
    },
    {
      news_id: '2',
      news_title: 'Our Fleet',
      news_desc:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.',
      news_image:
        '/assets/images/about-srilankan-cargo/find-out-more/img-2.png',
      news_btnTxt: 'Find Out More',
      news_action: '/srilankan-cargo/about-us/our-fleet',
    },
    {
      news_id: '3',
      news_title: 'Our Network',
      news_desc:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.',
      news_image:
        '/assets/images/about-srilankan-cargo/find-out-more/img-3.png',
      news_btnTxt: 'Find Out More',
      news_action: '#',
    },
  ];

  /*---News Highlight banner config---*/
  newsHightlightBannerConfig: SwiperOptions = {
    spaceBetween: 80,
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
        slidesPerView: 3,
        spaceBetween: 10,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 80,
      },
    },
  };

  /*------recent news header section-----*/
  recentNewsHeaderItems = [
    {
      id: '1',
      recentNewsHeader_Caption: 'Recent News Highlights of',
      recentNewsHeader_Details:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.app-recentnews-highlight-item',
    },
  ];

  /*------recent news highlight section-----*/
  recentNewsHighlights = [
    {
      recent_news_id: '1',
      recent_news_image:
        '/assets/images/about-srilankan-cargo/view-more/img-1.png',
      recent_news_desc:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
      recent_news_btnTxt: 'Find out more',
      recent_news_btnURL: '#',
    },
    {
      recent_news_id: '2',
      recent_news_image:
        '/assets/images/about-srilankan-cargo/view-more/img-2.png',
      recent_news_desc:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
      recent_news_btnTxt: 'Find out more',
      recent_news_btnURL: '#',
    },
    {
      recent_news_id: '3',
      recent_news_image:
        '/assets/images/about-srilankan-cargo/view-more/img-3.png',
      recent_news_desc:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
      recent_news_btnTxt: 'Find out more',
      recent_news_btnURL: '#',
    },
    {
      recent_news_id: '4',
      recent_news_image:
        '/assets/images/about-srilankan-cargo/view-more/img-4.png',
      recent_news_desc:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
      recent_news_btnTxt: 'Find out more',
      recent_news_btnURL: '#',
    },
  ];

  /*---recent news highlight config-----*/
  recentNewsHightlightConfig: SwiperOptions = {
    spaceBetween: 30,
    pagination: true,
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
        slidesPerView: 4,
      },
    },
  };

  /*------Environment site srilankan-----*/
  environmentSiteData = [
    {
      bottom_banner_header: 'Planet Friendly Srilankan of',
      bottom_banner_desc:
        'As the National Carrier of a country that thrives on tourism, we have dedicated ourselves to steer sustainable initiatives, fulfil national obligations and sensitize the community, thereby becoming an inspiration for others to follow.',
      bottom_banner_image: '/assets/images/about-srilankan-cargo/planet-friendly-srilankan/img-1.png',
      bottom_banner_btnTxt:'Find out more o',
      bottom_banner_btnURL:''
    },
  ];

  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM023', 'COM024', 'COM026', 'COM028', 'COM031'],
    LanguageCode: 'CLG001',
  };
  constructor(private contentService: ContentServices) {}

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.mainBannerData = JSON.parse(result[0].subComponent);
      this.newsHighlightItems = JSON.parse(result[1].subComponent);
      this.recentNewsHeaderItems= JSON.parse(result[2].subComponent);
      this.recentNewsHighlights=JSON.parse(result[3].subComponent);
      this.environmentSiteData= JSON.parse(result[4].subComponent);
    });
  }
}
