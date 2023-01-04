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
      banner_image: '/assets/images/our-fleet/our-fleet-banner.jpg',
    },
  ];

  /*-----fleet data-----*/
  fleetData = [
    {
      id: '1',
      flightName: 'Airbus A330-300',
      flightImages: [
        '/assets/images/our-fleet/fleet-images/flight-1.jpg',
        '/assets/images/our-fleet/fleet-images/flight-2.jpg',
        '/assets/images/our-fleet/fleet-images/flight-3.jpg',
      ],
      seatMap: '/assets/pdf/our-fleet/Seatmap-A350.pdf',
      fleetInfo: '/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      flightContent:
        '<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
    },
    {
      id: '2',
      flightName: 'Airbus A330-200',
      flightImages: [
        '/assets/images/our-fleet/fleet-images/flight-4.jpg',
        '/assets/images/our-fleet/fleet-images/flight-5.jpg',
        '/assets/images/our-fleet/fleet-images/flight-6.jpg',
      ],
      seatMap: '/assets/pdf/our-fleet/Seatmap-A350.pdf',
      fleetInfo: '/assets/pdf/our-fleetaer/lingus_seat_maps.pdf',
      flightContent:
        '<p>Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</p><p><br data-mce-bogus="1"></p><p>Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</p><p><br data-mce-bogus="1"></p><p>Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</p>',
    },
    {
      id: '2',
      flightName: 'Airbus A330-321',
      flightImages: [
        '/assets/images/our-fleet/fleet-images/flight-7.jpg',
        '/assets/images/our-fleet/fleet-images/flight-8.jpg',
        '/assets/images/our-fleet/fleet-images/flight-9.jpg',
      ],
      seatMap: '/assets/pdf/our-fleet/Seatmap-A350.pdf',
      fleetInfo: '/assets/pdf/our-fleet/aerlingus_seat_maps.pdf',
      flightContent:
        '<p>Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</p><p><br data-mce-bogus="1"></p><p>Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</p><p><br data-mce-bogus="1"></p>',
    },
  ];

  /*---thumbs gallery config file-----*/
  thumbsGalleryConfig: SwiperOptions = {
    spaceBetween: 10,
    navigation: true,
  };


    /*------API Page Data----*/
    data: any = {
      PageCode: 'PA002',
      InnerPageCode: 'IP015',
      CompoentList: ['COM040'],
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
    });
  }
}
