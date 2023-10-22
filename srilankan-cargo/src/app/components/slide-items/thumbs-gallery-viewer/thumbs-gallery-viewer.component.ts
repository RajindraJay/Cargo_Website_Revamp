import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { SwiperComponent } from 'swiper/angular';
import lgZoom from 'lightgallery/plugins/zoom';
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
import { BeforeSlideDetail } from 'lightgallery/lg-events';
import { Router } from '@angular/router';
// install Swiper modules
SwiperCore.use([FreeMode, Navigation, Thumbs]);

@Component({
  selector: 'app-thumbs-gallery-viewer',
  templateUrl: './thumbs-gallery-viewer.component.html',
  styleUrls: ['./thumbs-gallery-viewer.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ThumbsGalleryViewerComponent implements OnInit {
  @Input() thumbGalleryData: any;
  settings = {
    counter: false,
    plugins: [lgZoom]
  };

  onBeforeSlide = (detail: BeforeSlideDetail): void => {
    const { index, prevIndex } = detail;
    console.log(index, prevIndex);
  };

  //control the thumb events
  thumbsSwiper: any;

  /*---thumbs gallery config file-----*/
  thumbsGalleryConfig: SwiperOptions = {
    spaceBetween: 10,
    navigation: true,
  };

  constructor(config: NgbModalConfig, private modalService: NgbModal,private router:Router) {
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


  /**-----------tabs view controller------*/
  
  imageSilerView:any //check current array is slider type or not
  thumbRedirectType=false;//check whether buttons contains links or not
  thumbImagesStatus='';

  /**
   * Text content adjustments
   */
  textHeight='';

  ngOnInit(): void { 
    
    if(this.thumbGalleryData.thumb_images.length==0){
      this.thumbImagesStatus='d-none';
    }else{
      if(this.thumbGalleryData.thumb_view_type!='slider'){
        this.imageSilerView=false;
      }else{
        this.imageSilerView=true;
      }
    }
    
    if(this.thumbGalleryData.thumb_btn_redirect=='on'){
      this.thumbRedirectType=true;
    }

    if(window.location.pathname=="/ground-handling/cargo-center"){
      this.textHeight='text-height-cargo-center';
    }else{
      this.textHeight='text-height';
    }
    
  }

  
  redirectTo(url:string,optionName:string){
   
    if(url.includes("http")){
      window.open(url,"_blank")
    }else{
      console.log(optionName)
      localStorage.setItem('option',optionName);
      this.router.navigate([url]);
    }
  }
}
