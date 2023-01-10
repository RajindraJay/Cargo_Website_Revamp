import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { SwiperComponent } from 'swiper/angular';

import {
  ModalDismissReasons,
  NgbActiveModal,
  NgbModal,
  NgbModalConfig,
} from '@ng-bootstrap/ng-bootstrap';

// import Swiper core and required modules
import SwiperCore, {
  FreeMode,
  Navigation,
  SwiperOptions,
  Thumbs,
} from 'swiper';
import { SeatMapModalComponent } from '../../seat-map-modal/seat-map-modal.component';
// install Swiper modules
SwiperCore.use([FreeMode, Navigation, Thumbs]);

@Component({
  selector: 'app-ourfleet-thumbs-gallery',
  templateUrl: './ourfleet-thumbs-gallery.component.html',
  styleUrls: ['./ourfleet-thumbs-gallery.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OurfleetThumbsGalleryComponent implements OnInit {
  @Input() thumbGalleryData: any;

  //control the thumb events
  thumbsSwiper: any;

  /*---thumbs gallery config file-----*/
  thumbsGalleryConfig: SwiperOptions = {
    spaceBetween: 10,
    navigation: true,
  };

  constructor(config: NgbModalConfig, private modalService: NgbModal) {
    config.backdrop = 'static';
    config.keyboard = false;
  }

  /*----Onclick seat map button-----*/
  openSeatMapModal(item: any) {
    const modalRef = this.modalService.open(SeatMapModalComponent, {
      size: 'lg',
      windowClass: 'seat-map-frame',
      centered: true,
    });
    modalRef.componentInstance.fleetSeatMap = item;
  }

  ngOnInit(): void {
    console.log(this.thumbGalleryData);
  }
}
