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
      banner_heading: 'Our Fleet offline',
      banner_desc:
        '<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      banner_image: 'assets/images/our-fleet/our-fleet-banner.jpg',
    },
  ];

  /*-----fleet data-----*/
  fleetData = [
    {
      id: '1',
      thumb_title: 'Airbus A330-300 Offline',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/our-fleet/fleet-images/flight-1.jpg',
        'assets/images/our-fleet/fleet-images/flight-2.jpg',
        'assets/images/our-fleet/fleet-images/flight-3.jpg',
      ],
      thumb_btn_one_label:'Seat Map',
      thumb_btn_one_visibility:'',
      thumb_btn_one_resources:'/assets/pdf/our-fleet/Seatmap-A350.pdf',
      thumb_btn_one_redirectLink:'',
      thumb_btn_two_label:'Fleat info',
      thumb_btn_two_visibility:'',
      thumb_btn_two_resources:'/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      thumb_btn_two_redirectLink:'',
      thumb_btn_two_icon:'bi bi-info-circle',
      thumb_btn_two_icon_visibility:'',
      thumb_content:'<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',


      // seat_Map: 'assets/pdf/our-fleet/Seatmap-A350.pdf',
      // fleet_Info: 'assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      // flight_Content:
      //   '<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      // seatmapbtn_Text: 'Seat Map',
      // viewfleetbtn_Text: 'View fleet info',
      // viewfleetbtn_Icon: 'bi bi-info-circle',
      // modeldownloadbtn_Text:'Download'
    },
    {
      id: '1',
      thumb_title: 'Airbus A330-300 Offline',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/our-fleet/fleet-images/flight-1.jpg',
        'assets/images/our-fleet/fleet-images/flight-2.jpg',
        'assets/images/our-fleet/fleet-images/flight-3.jpg',
      ],
      thumb_btn_one_label:'Seat Map',
      thumb_btn_one_visibility:'',
      thumb_btn_one_resources:'/assets/pdf/our-fleet/Seatmap-A350.pdf',
      thumb_btn_one_redirectLink:'',
      thumb_btn_two_label:'Fleat info',
      thumb_btn_two_visibility:'',
      thumb_btn_two_resources:'/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      thumb_btn_two_redirectLink:'',
      thumb_btn_two_icon:'bi bi-info-circle',
      thumb_btn_two_icon_visibility:'',
      thumb_content:'<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',


      // seat_Map: 'assets/pdf/our-fleet/Seatmap-A350.pdf',
      // fleet_Info: 'assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      // flight_Content:
      //   '<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      // seatmapbtn_Text: 'Seat Map',
      // viewfleetbtn_Text: 'View fleet info',
      // viewfleetbtn_Icon: 'bi bi-info-circle',
      // modeldownloadbtn_Text:'Download'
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
