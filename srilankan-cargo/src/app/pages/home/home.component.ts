import {
  Component,
  OnInit,
  ViewEncapsulation,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { SwiperComponent } from 'swiper/angular';

// import Swiper core and required modules
import SwiperCore, {
  EffectFade,
  Autoplay,
  Pagination,
  Navigation,
  SwiperOptions,
  Swiper,
} from 'swiper';
import { auto } from '@popperjs/core';

import { ContentServices } from 'src/content.service';

import {
  NgbActiveModal,
  NgbModal,
  NgbModalConfig,
} from '@ng-bootstrap/ng-bootstrap';
import { ProductCategoryModalComponent } from 'src/app/components/product-category-modal/product-category-modal.component';
import { NavigationEnd, Router } from '@angular/router';
declare let $: any;
// install Swiper modules
SwiperCore.use([EffectFade, Autoplay, Pagination, Navigation]);

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit {
  dataFromAPI: { title: any; content: any }[] = [];

  /*----Main Carosel Items---------*/
  mainCaroselItems = [
    {
      id: 1,
      title: 'SriLankan Cargo "Bag It"',
      content:
        'SriLankan Cargo “Bag It” allows you to conveniently carry up to 100kg to over 37 destinations from Sri Lanka, when you make that decision to move overseas.',
      image: 'assets/images/main-carousel/slider4.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: 'd-none',
      btnUrl: '/products/special-services',
    },
    {
      id: 2,
      title: 'ULX',
      content:
        'Introducing ULX, our Airport-to-Airport premium product, when speed and service matter the most!',
      image: 'assets/images/main-carousel/img-2.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: '',
      btnUrl: '/products/special-services',
    },
    {
      id: 3,
      title: 'Handling of Perishables',
      content:
        'Our team of experts ensures that your perishable shipments arrive in the freshest form',
      image: 'assets/images/main-carousel/slider3.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: '',
      btnUrl: '/products/product-categories',
    },
    {
      id: 4,
      title: 'Handling of temperature controlled cargo',
      content:
        'Our cool room facilities at the Bandaranaike International Airport are fully equipped to handle your temperature sensitive shipments',
      image: 'assets/images/main-carousel/img-4.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: '',
      btnUrl: '/ground-handling/facilities',
    },
    {
      id: 5,
      title: '',
      content:
        '',
      image: 'assets/images/main-carousel/img-5.jpg',
      btnOneText: 'Explore',
      btnOneDisplay: '',
      btnUrl: '/about-us/about-cargo',
    },
  ];

  /*----Main Carosel Configurations-------*/
  mainCarouselConfig: SwiperOptions = {
    spaceBetween: 30,
    effect: 'fade',
    centeredSlides: true,
    autoplay: {
      delay: 5500,
      disableOnInteraction: false,
    },
    pagination: {
      clickable: true,
    },
    navigation: true,
    on: {
      slideChange: () => {
        //console.log("slide changed");
        //$.getScript('../assets/scripts/mainCaroselAnimation.js');
      },
    },
  };

  /*------Booking widget dynamic data----*/
  booking_widget_data = [
    {
      id: 1,
      widgetbtn_icon: 'bi bi-card-text',
      widgetbtn_name: 'Request Quote',
      widgetbtn_mobile: 'Request',
      widgetbtn_url: '/products/request-quote',
    },
    {
      id: 2,
      widgetbtn_icon: 'bi bi-hand-index',
      widgetbtn_name: 'Book Now',
      widgetbtn_mobile: 'Book',
      widgetbtn_url:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
    },
    {
      id: 3,
      widgetbtn_icon: 'bi bi-globe-americas',
      widgetbtn_name: 'Track Shipment',
      widgetbtn_mobile: 'Track',
      widgetbtn_url:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
    },
  ];

  /*------Flight Shedule bar Contnet Data----*/
  shedule_bar_data = [
    {
      id: 1,
      shedule_title: 'Flight Schedule',
      shedule_btnTxt: 'Find Schedule',
      shedule_btnUrl: '#',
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

  /*------Product Categories---------*/
  product_category = [
    {
      category_id: '1',
      category_name: 'Freshness Class',
      category_desc:
          'Specialist in perishable cargo',
        //'General freight carried efficiently and reliably, worldwide',
      category_image: 'assets/images/product-categories/product-1-new.jpg',
      category_btn1txt: 'Book Now',
      category_btn1txtURL:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '/products/request-quote',
    },
    {
      category_id: '2',
      category_name: 'Wellness Class',
      category_desc:
      'Specialist in pharmaceutical cargo',
        //"We're experts in carrying dangerous goods, safely and responsibly",
      category_image: 'assets/images/product-categories/product-2-new.jpg',
      category_btn1txt: 'Book Now',
      category_btn1txtURL:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '/products/request-quote',
    },
    {
      category_id: '3',
      category_name: 'Guardian Class',
      category_desc:
      'Specialist in live animal cargo',
        //'We handle beloved pets, precious livestock, and live animals with care and dignity, ensuring comfort and safety',
      category_image: 'assets/images/product-categories/product-3-new.jpg',
      category_btn1txt: 'Book Now',
      category_btn1txtURL:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '/products/request-quote',
    },
    {
      category_id: '4',
      category_name: 'Precious Class',
      category_desc:
      'Specialist in valuable and vulnerable cargo',
        //'Your perishables will arrive fresh with us, and always on time',
      category_image: 'assets/images/product-categories/product-4-new_011.jpg',
      category_btn1txt: 'Book Now',
      category_btn1txtURL:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '/products/request-quote',
    },
    {
      category_id: '5',
      category_name: 'ULX',
      category_desc: '',
      //'We ensure the highest security for your valuables',
      category_image: 'assets/images/product-categories/product-5-new_edited.jpg',
      category_btn1txt: 'Book Now',
      category_btn1txtURL:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '/products/request-quote',
    },
    {
      category_id: '6',
      category_name: 'Bag-It',
      category_desc: '',
      //"We're specialists in moving vulnerable items",
      category_image: 'assets/images/product-categories/product-6-new_edited.jpg',
      category_btn1txt: 'Book Now',
      category_btn1txtURL:
        'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      category_btn2txt: 'Request Quote',
      category_btn2txtURL: '/products/request-quote',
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
        slidesPerView: 5,
      },
      1025: {
        slidesPerView: 6,
      },
    },
  };

  /*----special services section-----*/
  special_services = [
    {
      service_id: '1',
      lgcardText: 'Bag It services',
      lgcardImage: 'assets/images/special-services/service-1.png',
      lgdesktopImage: 'assets/images/special-services/special-service-1.png',
      lgcardURLIndex: '0',
    },
    {
      service_id: '2',
      lgcardText: 'UL-Express (ULX)',
      lgcardImage: 'assets/images/special-services/service-2.png',
      lgdesktopImage: 'assets/images/special-services/special-service-1.png',
      lgcardURLIndex: '1',
    },
    {
      service_id: '3',
      lgcardText: 'Charter Flights',
      lgcardImage: 'assets/images/special-services/service-3.png',
      lgdesktopImage: 'assets/images/special-services/special-service-1.png',
      lgcardURLIndex: '2',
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
/*----Special Serv New section----*/
specialServ: SwiperOptions = {
  spaceBetween: 90,
  effect: 'fade',
  centeredSlides: true,
  autoplay: {
    delay: 5500,
    disableOnInteraction: false,
  },
  pagination: {
    clickable: true,
  },
  navigation: true,
  // breakpoints: {
  //   slidesPerView: 1,
  // },
  on: {
    slideChange: () => {
      //console.log("slide changed");
      //$.getScript('../assets/scripts/mainCaroselAnimation.js');
    },
  },
};
  /*----our network section-----*/
  our_network = [
    {
      id: '1',
      fullImageBtnTxt: 'Learn More',
      fullImageURL: 'assets/images/our-network/Map.png',
      fullImageBtnURL: '#',
    },
  ];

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

  worldwide_office_countries = [
    {
      country: 'Australia',
      // country_latitude: '-34.0484567',
      // country_longitude: '144.0344177',
      // zoomLevel: '5',
      // ComponentCode: 'COM033',
      country_code:'AU',
      //locations: [],
    },
    {
      country: 'Bangladesh',
      // country_latitude: '-34.0484567',
      // country_longitude: '144.0344177',
      // zoomLevel: '5',
      // ComponentCode: 'COM033',
      country_code:'BD',
      //locations: [],
    },
  ];

  // worldwide_office_branches = [
  //   {
  //     ComponentCode: 'COM033',
  //     SequenceNo: 1,
  //     station_address:
  //       'SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia',
  //     station_email: 'donna@gsacargo.com.au',
  //     country_name: 'Australia',
  //     country_code: '1064',
  //     station_active: '1',
  //     station_fax: '00 617 3860 6755',
  //     station_telephone: '00 617 3860 6700',
  //     station_location: 'assets/images/worldwide-offices/map-colombo.png',
  //     station_title: ' Brisbane ',
  //     station_mobile: '123456',
  //     station_sita: '1111111',
  //     station_operationHours: '22222222',
  //   },
  //   {
  //     ComponentCode: 'COM033',
  //     SequenceNo: 1,
  //     station_address:
  //       'SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia',
  //     station_email: 'donna@gsacargo.com.au',
  //     country_name: 'Australia',
  //     country_code: '1064',
  //     station_active: '1',
  //     station_fax: '00 617 3860 6755',
  //     station_telephone: '00 617 3860 6700',
  //     station_location: 'assets/images/worldwide-offices/map-colombo.png',
  //     station_title: ' Brisbane ',
  //     station_mobile: '6556465',
  //     station_sita: '',
  //     station_operationHours: '',
  //   },
  // ];

 // worldwide_office_branches_Attr_new: any;

  worldwide_office_branches_Attr: any = [
    {
      ComponentCode: 'COM033',
      SequenceNo: 1,
      station_address:
        'SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia',
      station_email: 'donna@gsacargo.com.au',
      country_name: 'Australia',
      country_code: '1064',
      station_active: '1',
      station_fax: '+61 738606755',
      station_telephone: '+61 738606700',
      station_location: 'assets/images/worldwide-offices/map-colombo.png',
      station_title: ' Brisbane ',
      city_latitude: '-37.7265801',
      city_longitude: '144.7568701',
    },
  ];

  worldwide_office_branches = [
    {
      country: 'Australia',
      country_latitude: '-34.0484567',
      country_longitude: '144.0344177',
      zoomLevel: '5',
      ComponentCode: 'COM033',
      locations: [
        {
          ComponentCode: 'COM033',
          SequenceNo: 1,
          station_address:
            'SriLankan Cargo,C/O - M/s MCH Aviation Holding Australia Pty Ltd,Level 1, DNATA Building, 25-35 Apac Drive,Tullamarine VIC 3043 Australia',
          station_email: 'srilankan@mchholding.com.au',
          country_name: 'Australia',
          country_code: 'AU',
          station_active: '1',
          station_fax: '+61 383185199',
          station_telephone: '+61 393397404',
          station_location: 'assets/images/worldwide-offices/map-colombo.png',
          station_title: ' Australia',
          city_latitude: '-37.7027368',
          city_longitude: '144.8279283',
        },
        // {
        //   ComponentCode: 'COM033',
        //   SequenceNo: 1,
        //   station_address:
        //     'SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia',
        //   station_email: 'donna@gsacargo.com.au',
        //   country_name: 'Australia',
        //   country_code: 'AU',
        //   station_active: '1',
        //   station_fax: '00 617 3860 6755',
        //   station_telephone: '00 617 3860 6700',
        //   station_location: 'assets/images/worldwide-offices/map-colombo.png',
        //   station_title: ' Brisbane ',
        //   city_latitude: '-35.0832284',
        //   city_longitude: '148.6241532',
        // },
        // {
        //   ComponentCode: 'COM033',
        //   SequenceNo: 1,
        //   station_address:
        //     'SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia',
        //   station_email: 'donna@gsacargo.com.au',
        //   country_name: 'Australia',
        //   country_code: '1064',
        //   station_active: '1',
        //   station_fax: '00 617 3860 6755',
        //   station_telephone: '00 617 3860 6700',
        //   station_location: 'assets/images/worldwide-offices/map-colombo.png',
        //   station_title: ' Sydney ',
        //   city_latitude: '-33.8472348',
        //   city_longitude: '150.6023128',
        // },
      ],
    },
    // {
    //   country: 'Bahrains',
    //   country_latitude: '26.1840256',
    //   country_longitude: '50.5362329',
    //   zoomLevel: '8',
    //   ComponentCode: 'COM033',
    //   locations: [
    //     {
    //       ComponentCode: 'COM033',
    //       SequenceNo: 1,
    //       station_address:
    //         'SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia',
    //       station_email: 'donna@gsacargo.com.au',
    //       country_name: 'Bahrains',
    //       country_code: '1064',
    //       station_active: '1',
    //       station_fax: '00 617 3860 6755',
    //       station_telephone: '00 617 3860 6700',
    //       station_location: 'assets/images/worldwide-offices/map-colombo.png',
    //       station_title: 'Bahrains',
    //       city_latitude: '26.1948076',
    //       city_longitude: '50.4693318',
    //     },
    //   ],
    // },
    {
      country: 'Bangladesh',
      country_latitude: '23.4271584',
      country_longitude: '85.045392',
      zoomLevel: '6',
      ComponentCode: 'COM033',
      locations: [
        {
          ComponentCode: 'COM033',
          SequenceNo: 1,
          station_address:
            'SriLankan Cargo C/o Wings Aviation Ltd Safura Tower (Level 4), 20 Kemal Ataturk Avenue, Banani C/A Dhaka 1213, Bangladesh',
          station_email: 'aruna.ratnayake@wingsaviation-bd.com',
          country_name: 'Bangladesh',
          country_code: 'BD',
          station_active: '1',
          station_fax: '+88 029892623',
          station_telephone: '+88 029892618',
          station_location: 'assets/images/worldwide-offices/map-colombo.png',
          station_title: 'Dhaka',
          city_latitude: '23.7866319',
          city_longitude: '90.3939817',
        },
      ],
    },
  ];

  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP006',
    CompoentList: [
      'COM009',
      'COM014',
      'COM013',
      'COM010',
      'COM011',
      'COM012',
      'COM032',
      //'COM033',
    ],
    LanguageCode: 'CLG001',
  };

  datas: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP006',
    CompoentList: ['COM033'],
    LanguageCode: 'CLG001',
  };

  constructor(
    private router: Router,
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
      console.log('connection success');
      this.mainCaroselItems = JSON.parse(result[0].subComponent);
      this.booking_widget_data = JSON.parse(result[1].subComponent);
      this.shedule_bar_data = JSON.parse(result[2].subComponent);
      this.product_category = JSON.parse(result[3].subComponent); //Comment due to JSOM Size Isuue In API
      this.special_services = JSON.parse(result[4].subComponent);
      this.our_network = JSON.parse(result[5].subComponent);
      this.worldwide_office_countries = JSON.parse(result[6].subComponent);
      //console.log(this.worldwide_office_countries);
      //this.worldwide_office_branches = JSON.parse(result[7].subComponent);

      this.contentService.getAllComponents(this.datas).subscribe((result) => {
        this.worldwide_office_branches_Attr = JSON.parse(
          result[0].subComponent
        );
        //console.log(this.worldwide_office_branches_Attr);
        // for (var k = 0; k < this.worldwide_office_countries.length; k++) {
        //   for (var j = 0; j < this.worldwide_office_branches_Attr.length; j++) {
        //     if (
        //       this.worldwide_office_countries[k].country ==
        //       this.worldwide_office_branches_Attr[j].country_name
        //     ) {
        //       this.worldwide_office_branches.push(
        //         this.worldwide_office_countries[k]
        //       );
        //       this.worldwide_office_branches_Attr_new = [];
        //       this.worldwide_office_branches_Attr_new.push(
        //         this.worldwide_office_branches_Attr[j]
        //       );
        //       this.worldwide_office_countries[k].locations = [];
        //       this.worldwide_office_branches_Attr = [];
        //       // this.worldwide_office_countries[k].locations.push(this.worldwide_office_branches_Attr_new[j])
        //     }
        //   }
        // }
        function combineArrays(countries:any, branches:any) {
          var combined = [];
        
          for (var i = 0; i < countries.length; i++) {
            var country = countries[i];
            var combinedCountry: any = {
              ComponentCode: country.ComponentCode,
              SequenceNo: country.SequenceNo,
              country: country.country,
              country_code: country.country_code,
              zoomLevel: country.zoomLevel,
              country_longitude: country.country_longitude,
              country_latitude: country.country_latitude,
              locations: []
            };
        
            for (var j = 0; j < branches.length; j++) {
              var branch = branches[j];
              if (branch.country_name === country.country) {
                var combinedBranch: any = {
                  ComponentCode: branch.ComponentCode,
                  SequenceNo: branch.SequenceNo,
                  station_address: branch.station_address,
                  station_email: branch.station_email,
                  country_name: branch.country_name,
                  country_code: branch.country_code,
                  station_location: branch.station_location,
                  city_longitude: branch.city_longitude,
                  station_active: branch.station_active,
                  station_fax: branch.station_fax,
                  station_telephone: branch.station_telephone,
                  city_latitude: branch.city_latitude,
                  station_title: branch.station_title,
                  station_mobile: branch.station_mobile
                };
        
                combinedCountry.locations.push(combinedBranch);
              }
            }
        
            combined.push(combinedCountry);
          }
        
          return combined;
        }
        
        // Usage
        var combinedArray = combineArrays(this.worldwide_office_countries, this.worldwide_office_branches_Attr);
        this.worldwide_office_branches = combinedArray;
        console.log(combinedArray);
        
        
      });

      this.dataFromAPI = JSON.parse(result[0].subComponent).map(
        (val: { title: any; content: any }) => ({
          title: val.title,
          content: val.content,
        })
      );
      // console.log( this.mainCaroselItems);
    });
  }

  ngAfterViewInit() {
    //$.getScript('../assets/scripts/commonScript.js');
  }
}
//data.map(val => ({name:val.name,description:val.description})); JSON.parse(result[0].subComponent);
