import {
  Component,
  OnInit,
  ViewEncapsulation,
  ElementRef,
  AfterViewInit,
  ViewChild,
  Renderer2,
} from '@angular/core';

import { SwiperComponent } from 'swiper/angular';

// import Swiper core and required modules
import SwiperCore, {
  FreeMode,
  Navigation,
  SwiperOptions,
  Thumbs,
} from 'swiper';
import { SeatMapModalComponent } from 'src/app/components/seat-map-modal/seat-map-modal.component';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { ContentServices } from 'src/content.service';
// install Swiper modules
SwiperCore.use([FreeMode, Navigation, Thumbs]);
@Component({
  selector: 'app-our-fleet',
  templateUrl: './our-fleet.component.html',
  styleUrls: ['./our-fleet.component.scss'],
})
export class OurFleetComponent implements OnInit {
  /*-----Main Banner-----------*/
  ourFleetBannerData = [
    {
      id: '1',
      banner_heading: 'Our Fleet',
      banner_desc:
        'SriLankan Airlines currently has an all-Airbus fleet of 23 modern, sophisticated aircraft which includes:Twelve A330 (long haul) eleven A320/A321 aircraft (medium haul).',
      banner_image: 'assets/images/our-fleet/our-fleet-banner-new-edited.jpg',
    },
  ];

  /*-----fleet data-----*/
  fleetData = [
    {
      id: '1',
      thumb_view_type:"slider",
      thumb_btn_redirect:"off",
      thumb_title: 'Airbus A330 - 300',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/our-fleet/fleet-images/flight-1.jpg',
        'assets/images/our-fleet/fleet-images/flight-2.jpg',
        'assets/images/our-fleet/fleet-images/flight-3.jpg',
      ],
      thumb_btn_one_label:'ULD Configuration',
      thumb_btn_one_visibility:'',
      thumb_btn_one_resources:'/assets/pdf/our-fleet/Seatmap-A350.pdf',
      thumb_btn_one_redirectLink:'',
      thumb_btn_two_label:'',
      thumb_btn_two_visibility:'d-none',
      thumb_btn_two_resources:'/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      thumb_btn_two_redirectLink:'',
      thumb_btn_two_icon:'',
      thumb_btn_two_icon_visibility:'',
      thumb_content:'<p class="MsoNormal" style="margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font color="#666666" face="Arial, sans-serif"><span style="font-size: 12.6667px;">Our fleet consists of seven A330-300 aircraft that provides customers the opportunity to securely send cargo on pallets and in containers. Each aircraft holds the capacity to carry 15,000 kg in Medium-haul and 10,000 kg in Long-haul travel with a volume of 78 cubic metres.</span></font><br></p>',
    },
    {
      id: '2',
      thumb_view_type:"slider",
      thumb_btn_redirect:"off",
      thumb_title: 'Airbus A330 - 200',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/our-fleet/fleet-images/flight-4.jpg',
        'assets/images/our-fleet/fleet-images/flight-5.jpg',
        'assets/images/our-fleet/fleet-images/flight-6.jpg',
      ],
      thumb_btn_one_label:'ULD Configuration',
      thumb_btn_one_visibility:'',
      thumb_btn_one_resources:'/assets/pdf/our-fleet/Seatmap-A350.pdf',
      thumb_btn_one_redirectLink:'',
      thumb_btn_two_label:'',
      thumb_btn_two_visibility:'d-none',
      thumb_btn_two_resources:'/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      thumb_btn_two_redirectLink:'',
      thumb_btn_two_icon:'',
      thumb_btn_two_icon_visibility:'',
      thumb_content:'<p class="MsoNormal" style="margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font color="#666666" face="Arial, sans-serif"><span style="font-size: 12.6667px;">Our fleet consists of five A330-200 aircraft that provides customers the opportunity to securely send cargo on pallets and in containers. Each aircraft holds the capacity to carry 13,000 kg in Medium-haul and 8,000 kg in Long-haul travel with a volume of 68 cubic metres.</span></font><br></p>',
    },
    {
      id: '1',
      thumb_view_type:"slider",
      thumb_btn_redirect:"off",
      thumb_title: 'Airbus A320',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/our-fleet/fleet-images/flight-7.jpg',
        'assets/images/our-fleet/fleet-images/flight-8.jpg',
        'assets/images/our-fleet/fleet-images/flight-9.jpg',
      ],
      thumb_btn_one_label:'ULD Configuration',
      thumb_btn_one_visibility:'d-none',
      thumb_btn_one_resources:'/assets/pdf/our-fleet/Seatmap-A350.pdf',
      thumb_btn_one_redirectLink:'',
      thumb_btn_two_label:'ULD Configuration',
      thumb_btn_two_visibility:'d-none',
      thumb_btn_two_resources:'/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      thumb_btn_two_redirectLink:'',
      thumb_btn_two_icon:'',
      thumb_content:'<p class="MsoNormal" style="margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font color="#666666" face="Arial, sans-serif"><span style="font-size: 12.6667px;">Our narrow body fleet consists of five A320 aircraft that carries cargo in the bulk cargo compartment. Each aircraft holds the capacity to carry 3,000 kg of cargo with a volume of 20 cubic metres.</span></font><br></p>',
    },
    {
      id: '1',
      thumb_view_type:"slider",
      thumb_btn_redirect:"off",
      thumb_title: 'Airbus A320 neo',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/our-fleet/fleet-images/flight-7.jpg',
        'assets/images/our-fleet/fleet-images/flight-8.jpg',
        'assets/images/our-fleet/fleet-images/flight-9.jpg',
      ],
      thumb_btn_one_label:'ULD Configuration',
      thumb_btn_one_visibility:'d-none',
      thumb_btn_one_resources:'/assets/pdf/our-fleet/Seatmap-A350.pdf',
      thumb_btn_one_redirectLink:'',
      thumb_btn_two_label:'',
      thumb_btn_two_visibility:'d-none',
      thumb_btn_two_resources:'/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      thumb_btn_two_redirectLink:'',
      thumb_btn_two_icon:'',
      thumb_content:'<p class="MsoNormal" style="margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font color="#666666" face="Arial, sans-serif"><span style="font-size: 12.6667px;">Our narrow body fleet consists of two A320-NEO aircraft that carries cargo in the bulk cargo compartment. Each aircraft holds the capacity to carry 3,000 kg of cargo with a volume of 20 cubic metres.</span></font><br></p>',
    },
    {
      id: '1',
      thumb_view_type:"slider",
      thumb_btn_redirect:"off",
      thumb_title: 'Airbus A321 neo',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/our-fleet/fleet-images/flight-7.jpg',
        'assets/images/our-fleet/fleet-images/flight-8.jpg',
        'assets/images/our-fleet/fleet-images/flight-9.jpg',
      ],
      thumb_btn_one_label:'ULD Configuration',
      thumb_btn_one_visibility:'d-none',
      thumb_btn_one_resources:'/assets/pdf/our-fleet/Seatmap-A350.pdf',
      thumb_btn_one_redirectLink:'',
      thumb_btn_two_label:'',
      thumb_btn_two_visibility:'d-none',
      thumb_btn_two_resources:'/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      thumb_btn_two_redirectLink:'',
      thumb_btn_two_icon:'',
      thumb_content:'<p class="MsoNormal" style="margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font color="#666666" face="Arial, sans-serif"><span style="font-size: 12.6667px;">Our narrow body fleet consists of four A321-NEO aircraft that carries cargo in the bulk cargo compartment. Each aircraft holds the capacity to carry 4,000 kg of cargo with a volume of 25 cubic metres.</span></font><br></p>',
    },

  ];

  /*---thumbs gallery config file-----*/
  thumbsGalleryConfig: SwiperOptions = {
    spaceBetween: 10,
    navigation: true,
  };
  test:any;
  test2!: any[];
  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP015',
    CompoentList: ['COM040', 'COM041'],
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


  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.ourFleetBannerData = JSON.parse(result[0].subComponent);
      this.fleetData = JSON.parse(result[1].subComponent);
      this.fleetData.forEach(ele => {
        ele.thumb_images=ele.thumb_images.toString().split(',')
      });
    });
  }
}
