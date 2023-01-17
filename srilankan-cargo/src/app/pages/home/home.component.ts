import {
  Component,
  OnInit,
  ViewEncapsulation,
  ElementRef,
} from '@angular/core';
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

import {
  NgbActiveModal,
  NgbModal,
  NgbModalConfig,
} from '@ng-bootstrap/ng-bootstrap';

import { ProductCategoryModalComponent } from 'src/app/components/product-category-modal/product-category-modal.component';

// install Swiper modules
SwiperCore.use([EffectFade, Autoplay, Pagination, Navigation]);

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit {
  

  dataFromAPI: {title: any, content:any}[]=[];

  /*-----Worldwide office Section----*/
  sla_locations = [
    {
      id: '1',
      locationName: 'Colombo',
      locationAddress:
        'No 10-12,SriLankan Airlines Ltd,Sir Baron Jayathilake Mawatha,Colombo 01,Sri Lanka',
      exportsExtension: '<b>Exports</b> - 0094 19733 3279 / 3259 / 3284',
      reservationsExtension:
        '<b>Reservations</b> - 3261 / 3283 / 1358 / 3276 / 3286',
      importsExtension: '<b>Imports</b> - 3281 , 3280',
      fax: '<b>Fax</b> - 00 941 9733 5313',
      email: '<b>E-mail</b> - clifford.rodrigo@srilankan.com',
      locationImage: 'assets/images/worldwide-offices/map-colombo.png',
    },
    {
      id: '2',
      locationName: 'London',
      locationAddress: '9138 Bow Ridge Street,Oak Park, MI 48237',
      exportsExtension: '<b>Exports</b> - Exports London',
      reservationsExtension: '<b>Reservations</b> - Reservations London',
      importsExtension: '<b>Imports</b> - Imports London',
      fax: '<b>Fax</b> - 123456',
      email: '<b>E-mail</b> - testing.1@srilankan.com',
      locationImage: 'assets/images/worldwide-offices/map-london.jpg',
    },
  ];

  /*--------Origin and Destination api data-----------*/
  origin_data = [
    {
      value: 'location-1',
      displayName: 'location-1',
    },
    {
      value: 'location-2',
      displayName: 'location-2',
    },
  ];
  destination_data = [
    {
      value: 'location-destination-1',
      displayName: 'location-destination-1',
    },
    {
      value: 'location-destination-2',
      displayName: 'location-destination-2',
    },
  ];
  /*----Main Carosel Items---------*/
  mainCaroselItems = [
    {
      id: 1,
      title: 'Title 1 Offline',
      content:
        'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      image: 'assets/images/main-carousel/img-3.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: 'd-none',
    },
    {
      id: 2,
      title: 'Title 2',
      content:
        'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      image: 'assets/images/main-carousel/img-2.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: '',
    },
    {
      id: 3,
      title: 'Title 3',
      content:
        'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      image: 'assets/images/main-carousel/img-1.jpg',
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

  /*------Product Categories---------*/
  product_category = [
    {
      category_id: '1',
      category_name: 'General Cargo o',
      category_desc:
        'SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.',
      category_image: 'assets/images/product-categories/product-1.png',
      category_btn1txt: 'Book Now',
      category_btn1txtURL: '',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '',
    },
    {
      category_id: '2',
      category_name: 'Dangerous Goods o',
      category_desc:
        'SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.',
      category_image: 'assets/images/product-categories/product-2.png',
      category_btn1txt: 'Book Now',
      category_btn1txtURL: '',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '',
    },
    {
      category_id: '3',
      category_name: 'Live Animals',
      category_desc:
        'SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.',
      category_image: 'assets/images/product-categories/product-3.png',
      category_btn1txt: 'Book Now',
      category_btn1txtURL: '',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '',
    },
    {
      category_id: '4',
      category_name: 'Perishables',
      category_desc:
        'SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.',
      category_image: 'assets/images/product-categories/product-4.png',
      category_btn1txt: 'Book Now',
      category_btn1txtURL: '',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '',
    },
    {
      category_id: '5',
      category_name: 'Valuables',
      category_desc:
        'SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.',
      category_image: 'assets/images/product-categories/product-5.png',
      category_btn1txt: 'Book Now',
      category_btn1txtURL: '',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '',
    },
    {
      category_id: '6',
      category_name: 'Vulnerables',
      category_desc:
        'SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.',
      category_image: 'assets/images/product-categories/product-6.png',
      category_btn1txt: 'Book Now',
      category_btn1txtURL: '',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '',
    },
  ];

  /*---------Product Category Config---------*/
  productCategoryConfig: SwiperOptions = {
    spaceBetween: 10,
    pagination: false,
    navigation: true,
    breakpoints: {
      // 320:{
      //   slidesPerView: 2,
      // },
      425: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 6,
      },
    },
  };

  /*----special services section-----*/
  special_services = [
    {
      service_id: '1',
      lgcardText: 'Bag It services o',
      lgcardImage: 'assets/images/special-services/service-1.png',
      lgcardURL: '#',
    },
    {
      service_id: '2',
      lgcardText: 'UL-Express (ULX) o',
      lgcardImage: 'assets/images/special-services/service-2.png',
      lgcardURL: '#',
    },
    {
      service_id: '3',
      lgcardText: 'Charter Flights o',
      lgcardImage: 'assets/images/special-services/service-3.png',
      lgcardURL: '#',
    },
  ];

  /*---special services config---*/
  specialServiceConfig: SwiperOptions = {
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

  /*----our network section-----*/
  our_network = [
    {
      id: '1',
      fullImageBtnTxt: 'Learn More O',
      fullImageURL: 'assets/images/our-network/Map.png',
      fullImageBtnURL: '#',
    },
  ];

  /*-----Worldwide office Section----*/
  worldwide_office_countries = [
    {
      country_code: '1064',
      country_name: 'Australia offline',
    },
    {
      country_code: '1071',
      country_name: 'Bahrains offline',
    },
  ];

  worldwide_office_branches = [
    {
      "ComponentCode": "COM033",
      "SequenceNo": 1,
      "station_address": "SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia",
      "station_email": "donna@gsacargo.com.au",
      "country_name": "Australia",
      "country_code": "1064",
      "station_active": "1",
      "station_fax": "00 617 3860 6755",
      "station_telephone": "00 617 3860 6700",
      "station_location": "assets/images/worldwide-offices/map-colombo.png",
      "station_title": " Brisbane ",
      "station_mobile": "",
      "station_sita": "",
      "station_operationHours": ""
  },
  {
    "ComponentCode": "COM033",
    "SequenceNo": 1,
    "station_address": "SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia",
    "station_email": "donna@gsacargo.com.au",
    "country_name": "Australia",
    "country_code": "1064",
    "station_active": "1",
    "station_fax": "00 617 3860 6755",
    "station_telephone": "00 617 3860 6700",
    "station_location": "assets/images/worldwide-offices/map-colombo.png",
    "station_title": " Brisbane ",
    "station_mobile": "6556465",
    "station_sita": "",
    "station_operationHours": ""
}
  ];
  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP006',
    CompoentList: ['COM009', 'COM014', 'COM013', 'COM010', 'COM011', 'COM012', 'COM032', 'COM033'],
    LanguageCode: 'CLG001',
  };

  constructor(
    config: NgbModalConfig,
    private modalService: NgbModal,
    private contentService: ContentServices
  ) {
    config.backdrop = 'static';
    config.keyboard = false;
  }

  /**-----onclick open modal category------- */
  openMoreDetailModal(item: any) {
    const modalRef = this.modalService.open(ProductCategoryModalComponent, {
      size: 'lg',
      windowClass: 'product-category-frame',
      centered: true,
    });
    modalRef.componentInstance.categoryData = item;
  }

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.mainCaroselItems = JSON.parse(result[0].subComponent);
      this.booking_widget_data = JSON.parse(result[1].subComponent);
      this.shedule_bar_data = JSON.parse(result[2].subComponent);
      this.product_category = JSON.parse(result[3].subComponent); //Comment due to JSOM Size Isuue In API
      this.special_services = JSON.parse(result[4].subComponent);
      this.our_network = JSON.parse(result[5].subComponent);
      this.worldwide_office_countries= JSON.parse(result[6].subComponent);
      this.worldwide_office_branches=JSON.parse(result[7].subComponent);
      // this.dataFromAPI=JSON.parse(result[0].subComponent).map((val: { title: any; content: any; }) => ({title:val.title,content:val.content}));
      // console.log( this.dataFromAPI);
    });
  }
}
//data.map(val => ({name:val.name,description:val.description})); JSON.parse(result[0].subComponent);
