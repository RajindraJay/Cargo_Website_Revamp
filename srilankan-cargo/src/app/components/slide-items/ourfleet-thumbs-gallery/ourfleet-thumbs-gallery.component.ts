import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { SwiperComponent } from "swiper/angular";

// import Swiper core and required modules
import SwiperCore, { FreeMode, Navigation, SwiperOptions, Thumbs } from "swiper";
// install Swiper modules
SwiperCore.use([FreeMode, Navigation, Thumbs]);

@Component({
  selector: 'app-ourfleet-thumbs-gallery',
  templateUrl: './ourfleet-thumbs-gallery.component.html',
  styleUrls: ['./ourfleet-thumbs-gallery.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OurfleetThumbsGalleryComponent implements OnInit {
  @Input() thumbGalleryData:any
  
  //control the thumb events
  thumbsSwiper: any;

    /*---thumbs gallery config file-----*/
    thumbsGalleryConfig:SwiperOptions={
      spaceBetween:10,
      navigation:true,
    }
  

  constructor() { }

  ngOnInit(): void {
    console.log(this.thumbGalleryData)
    
  }

}
