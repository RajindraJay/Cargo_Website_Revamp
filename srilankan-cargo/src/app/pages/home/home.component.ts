import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { SwiperComponent } from "swiper/angular";

// import Swiper core and required modules
import SwiperCore, { EffectFade, Autoplay, Pagination, Navigation, SwiperOptions } from "swiper";

// install Swiper modules
SwiperCore.use([Pagination, Navigation]);

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements OnInit {

   /*----Main Carosel Items---------*/

   mainCaroselItems = [
    {
      id: 1,
      title: 'Title 1',
      caption: 'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      imgUrl: '/assets/images/main-carousel/img-1.jpg',
      btnOneDisplay: 'd-none',
    },
    {
      id: 2,
      title: 'Title 2',
      caption: 'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      imgUrl: '/assets/images/main-carousel/img-2.jpg',
      btnOneDisplay: '',
    },
    {
      id: 3,
      title: 'Title 3',
      caption: 'At SriLankan we combines the fascination of an authentic service with segment-specific techcnology & high practically',
      imgUrl: '/assets/images/main-carousel/img-3.jpg',
      btnOneDisplay: '',
    }
  ]

  /*----Main Carosel Configurations-------*/

  mainCarouselConfig : SwiperOptions = {
    spaceBetween:30,
    effect:'fade',
    centeredSlides:true,
    autoplay:{
      delay: 3500,
      disableOnInteraction: false
    },
    pagination: {
      clickable: true
    },
    navigation: true
  }

  /*------Booking widget dynamic data----*/
  booking_widget_data=[
    {
      id:1,
      widget_icon_class:"bi bi-card-text",
      widget_body:"Request Quote",
      widget_body_mobile:"Quote"
    },
    {
      id:2,
      widget_icon_class:"bi bi-hand-index",
      widget_body:"Book Now",
      widget_body_mobile:"Book"
    },
    {
      id:3,
      widget_icon_class:"bi bi-globe-americas",
      widget_body:"Track Shipment",
      widget_body_mobile:"Track"
    },
  ]

  /*--------Origin and Destination api data-----------*/
  origin_data=[
    {
      "value":"location-1",
      "displayName":"location-1"
    },
    {
      "value":"location-2",
      "displayName":"location-2"
    }
  ]
  destination_data=[
    {
      "value":"location-destination-1",
      "displayName":"location-destination-1"
    },
    {
      "value":"location-destination-2",
      "displayName":"location-destination-2"
    }
  ]


  constructor() { }

  ngOnInit(): void {
   
  }
  

 
  


 

}
