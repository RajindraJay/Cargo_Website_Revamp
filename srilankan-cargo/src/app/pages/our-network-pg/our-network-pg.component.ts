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
      banner_heading: 'Our Network offline',
      banner_desc:
        '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.&nbsp;</p><p>Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellu</p>',
      banner_image: '/assets/images/our-network/net-3.jpg',
    },
  ];

  /*-----content dataset---*/
  contentDataset = [
    {
      id: '1',
      networkcontent_title: 'Connecting your cargo with the world offline',
      networkcontent_desc: '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.</p>',
    }
  ]

  /*-----content dataset images---*/
  contentImages = [
    {
      image_title: 'Air Network',
      image_url: '/assets/images/our-network/net-1.jpg'
    },
    {
      image_title: 'Road Network',
      image_url: '/assets/images/our-network/net-2.jpg'
    },
    {
      image_title: 'Partner Network',
      image_url: '/assets/images/our-network/net-3.jpg'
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
  constructor(private contentService: ContentServices) { }

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.ourNetworkBannerData = JSON.parse(result[0].subComponent);
      this.contentDataset = JSON.parse(result[1].subComponent);
    });
  }

}
