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
      banner_heading: 'About SriLankan Cargo',
      banner_desc:
        'SriLankan Cargo is the Cargo Arm of SriLankan Airlines - The National Carrier of Sri Lanka.',
      banner_image: 'assets/images/about-srilankan-cargo/intro-image-new-edited.jpg',
    },
  ];
  /*---news hightligt banner data---*/
  newsHighlightItems = [
    {
      news_id: '1',
      news_title: 'Our Story',
      news_desc:
        'Connecting Sri Lanka to the World and Bringing the World to Sri Lanka.',
      news_image:
        'assets/images/about-srilankan-cargo/find-out-more/img-1.jpg',
      news_btnTxt: 'Find Out More',
      news_actionURL: 'our-story',
    },
    {
      news_id: '2',
      news_title: 'Our Fleet',
      news_desc:
        'An All-Airbus Widebody and Narrowbody Fleet.',
      news_image:
        'assets/images/about-srilankan-cargo/find-out-more/img-2.png',
      news_btnTxt: 'Find Out More',
      news_actionURL: 'our-fleet',
    },
    {
      news_id: '3',
      news_title: 'Our Network',
      news_desc:
        'We Carry Your Goods to the World.',
      news_image:
        'assets/images/about-srilankan-cargo/find-out-more/img-3.png',
      news_btnTxt: 'Find Out More',
      news_actionURL: 'our-network',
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
      recentNewsHeader_Caption: 'Recent News Highlights',
      recentNewsHeader_Details:
        "What We've Been Doing Lately",
    },
  ];

  /*------recent news highlight section-----*/
  // recentNewsHighlights = [
  //   {
  //     recent_news_id: '1',
  //     recent_news_image:
  //       'assets/images/about-srilankan-cargo/view-more/img-1.png',
  //     recent_news_desc:
  //       'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
  //     recent_news_btnTxt: 'Find out more',
  //     recent_news_btnURL: '#',
  //   },
  //   {
  //     recent_news_id: '2',
  //     recent_news_image:
  //       'assets/images/about-srilankan-cargo/view-more/img-2.png',
  //     recent_news_desc:
  //       'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
  //     recent_news_btnTxt: 'Find out more',
  //     recent_news_btnURL: '#',
  //   },
  //   {
  //     recent_news_id: '3',
  //     recent_news_image:
  //       'assets/images/about-srilankan-cargo/view-more/img-3.png',
  //     recent_news_desc:
  //       'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
  //     recent_news_btnTxt: 'Find out more',
  //     recent_news_btnURL: '#',
  //   },
  //   {
  //     recent_news_id: '4',
  //     recent_news_image:
  //       'assets/images/about-srilankan-cargo/view-more/img-4.png',
  //     recent_news_desc:
  //       'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.',
  //     recent_news_btnTxt: 'Find out more',
  //     recent_news_btnURL: '#',
  //   },
  // ];

  recentNewsHighlights =  [
    {
      id:"1",
      image_url:"assets/images/news-highlights/news-1.jpg",
      news_date:"12/02/2023",
      news_header:"SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product",
      news_content:"SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most. This product offers our customers with advantages such as late bookings, late acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales office for further information.",
      news_pin:"on",
      news_uploader:"Theruni Alles"
    },
    {
      id:"2",
      image_url:"assets/images/news-highlights/news-2.jpg",
      news_date:"12/02/2023",
      news_header:"SriLankan Cargo launch a new mobile application",
      news_content:"As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin:"off",
      news_uploader:"Theruni Alles"
    },
    {
      id:"2",
      image_url:"assets/images/news-highlights/news-2.jpg",
      news_date:"12/02/2023",
      news_header:"SriLankan Cargo launch a new mobile application",
      news_content:"As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin:"off",
      news_uploader:"Theruni Alles"
    },
    {
      id:"2",
      image_url:"assets/images/news-highlights/news-2.jpg",
      news_date:"12/02/2023",
      news_header:"SriLankan Cargo launch a new mobile application",
      news_content:"As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin:"off",
      news_uploader:"Theruni Alles"
    },
    {
      id:"2",
      image_url:"assets/images/news-highlights/news-2.jpg",
      news_date:"12/02/2023",
      news_header:"SriLankan Cargo launch a new mobile application",
      news_content:"As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin:"off",
      news_uploader:"Theruni Alles"
    }
  ]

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
      bottom_banner_header: 'Planet Friendly SriLankan',
      bottom_banner_desc:
        'As the National Carrier of a country that thrives on tourism, we have dedicated ourselves to steer sustainable initiatives, fulfil national obligations and sensitize the community, thereby becoming an inspiration for others to follow.',
      bottom_banner_image: 'assets/images/about-srilankan-cargo/planet-friendly-srilankan/img-1.png',
      bottom_banner_btnTxt:'Find out more',
      bottom_banner_btnURL:'https://www.srilankan.com/environment/'
    },
  ];


  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM023', 'COM024', 'COM026', 'COM028', 'COM031'],
    LanguageCode: 'CLG001',
  };
  datas: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM055'],
    LanguageCode: 'CLG001',
  };
  constructor(private contentService: ContentServices) {}

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.mainBannerData = JSON.parse(result[0].subComponent);
      this.newsHighlightItems = JSON.parse(result[1].subComponent);
      this.recentNewsHeaderItems= JSON.parse(result[2].subComponent);
      //this.recentNewsHighlights=JSON.parse(result[3].subComponent);
      this.environmentSiteData= JSON.parse(result[4].subComponent);
    });
    this.contentService.getAllComponents(this.datas).subscribe((result) => {
      this.recentNewsHighlights= JSON.parse(result[0].subComponent);
      // const currentDate = new Date();
      // var startDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, currentDate.getDate());
      // var endDate = new Date();
      // this.recentNewsHighlights = $.grep(this.recentNewsHighlights, function(a:any){
      //   var aDate = new Date(a.news_date);
      //   return aDate >= startDate && aDate <= endDate;
      // });
      var length = this.recentNewsHighlights.length;
      this.recentNewsHighlights = this.recentNewsHighlights.slice(length - 4, length);
    });
      var length = this.recentNewsHighlights.length;
      this.recentNewsHighlights = this.recentNewsHighlights.slice(length - 4, length);
  }



}
