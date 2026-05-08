import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { SwiperComponent } from 'swiper/angular';
import lgZoom from 'lightgallery/plugins/zoom';
import { ContentServices } from 'src/content.service';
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

  constructor(config: NgbModalConfig, private modalService: NgbModal,private router:Router,private contentServices: ContentServices) {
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
  procatid: any;
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP008',
    CompoentList: ['COM079'],
    LanguageCode: 'CLG001',
  };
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
   
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.security_features = JSON.parse(result[0].subComponent);
    });
  }
  security_features = [
    {
      procatid: '1',
      secid: '1',
      imgUrl: 'assets/images/product-categories/security/Icon-11.jpg',
      feature: '24/7 security surveillance at all stages',
    },
    {
      procatid: '1',
      secid: '2',
      imgUrl: 'assets/images/product-categories/security/Icon-12.jpg',
      feature: 'Secured vaults',
    },
    {
      procatid: '1',
      secid: '3',
      imgUrl: 'assets/images/product-categories/security/Icon-13.jpg',
      feature: 'Authorised security personnel',
    },
    {
      procatid: '1',
      secid: '4',
      imgUrl: 'assets/images/product-categories/security/Icon-14.jpg',
      feature: 'IATA qualified handling staff',
    },
    {
      procatid: '1',
      secid: '5',
      imgUrl: 'assets/images/product-categories/security/Icon-15.jpg',
      feature: 'Security escort service',
    },
    {
      procatid: '1',
      secid: '6',
      imgUrl: 'assets/images/product-categories/security/Icon-16.jpg',
      feature: 'Priority booking and priority uplift',
    },
    {
      procatid: '1',
      secid: '7',
      imgUrl: 'assets/images/product-categories/security/Icon-17.jpg',
      feature: 'Milestone updates',
    },
    {
      procatid: '1',
      secid: '8',
      imgUrl: 'assets/images/product-categories/security/Icon-18.jpg',
      feature: '24/7 dedicated Call Centre',
    },
    {
      procatid: '2',
      secid: '1',
      imgUrl: 'assets/images/product-categories/security/Icon-11.jpg',
      feature: '24/7 security surveillance at all stages',
    },
    {
      procatid: '2',
      secid: '2',
      imgUrl: 'assets/images/product-categories/security/Icon-12.jpg',
      feature: 'Secured vaults',
    },
    {
      procatid: '2',
      secid: '3',
      imgUrl: 'assets/images/product-categories/security/Icon-12.jpg',
      feature: 'Secured vaults',
    },
  ]

  
  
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
