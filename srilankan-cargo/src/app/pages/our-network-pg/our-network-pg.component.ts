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
import { ContentServices } from 'src/content.service';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { NetworkMapModalComponent } from 'src/app/components/network-map-modal/network-map-modal.component';

// install Swiper modules
SwiperCore.use([EffectFade, Autoplay, Pagination, Navigation]);
@Component({
  selector: 'app-our-network-pg',
  templateUrl: './our-network-pg.component.html',
  styleUrls: ['./our-network-pg.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OurNetworkPgComponent implements OnInit {
  /*-----Main Banner-----------*/
  ourNetworkBannerData = [
    {
      id: '1',
      banner_heading: 'Our Network',
      banner_desc:
        'Fast and reliable services to a global network of destinations, further expanded through partnerships',
      banner_image: 'assets/images/our-network/net-3.jpg',
    },
  ];

  /*-----content dataset---*/
  contentDataset = [
    {
      id: '1',
      networkcontent_title: 'Global Connectivity',
      networkcontent_desc: '<p class="MsoNormal" style="margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font color="#666666" face="Arial, sans-serif"><span style="font-size: 12.6667px;">SriLankan Cargo provides connectivity to its global network of 36 destinations in 21 countries across Europe, the Middle East, South Asia, Southeast Asia, the Far East and Australia. Leveraging road and partner networks, we provide our customers with the flexibility to move cargo further beyond the destinations we serve. This includes utilizing road networks to connect domestic and international destinations in Europe, the Far East, the Middle East, India and Australia. Our extensive partner network also further expands our reach, helping us to serve over 200 destinations, worldwide.</span></font><br></p>',
    }
  ]

  /*-----content dataset images---*/
  contentImages = [
    {
      image_title: 'UL Network',
      image_url: 'assets/images/our-network/net-4.jpg'
    },
    {
      image_title: 'Road Network',
      image_url: 'assets/images/our-network/net-2.jpg'
    },
    {
      image_title: 'Partner Network',
      image_url: 'assets/images/our-network/net-3.jpg'
    }
  ]

  /*----ournetwork page slider config------*/
  specialServiceConfig: SwiperOptions = {
    spaceBetween: 1,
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

  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP016',
    CompoentList: ['COM042', 'COM043'],
    LanguageCode: 'CLG001',
  };
  constructor(private contentService: ContentServices) {
    
  }




  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.ourNetworkBannerData = JSON.parse(result[0].subComponent);
      this.contentDataset = JSON.parse(result[1].subComponent);
    });


   
  }

}
