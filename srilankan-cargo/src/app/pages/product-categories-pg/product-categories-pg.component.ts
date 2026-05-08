import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import SwiperCore, {
  FreeMode,
  Navigation,
  SwiperOptions,
  Thumbs,
} from 'swiper';

@Component({
  selector: 'app-product-categories-pg',
  templateUrl: './product-categories-pg.component.html',
  styleUrls: ['./product-categories-pg.component.scss']
})
export class ProductCategoriesPgComponent implements OnInit {
    /*-----Main Banner-----------*/
    productCategoriesBanner = [
      {
        id: '1',
        banner_heading: 'Product Categories',
        banner_desc:
          '<p>SriLankan Cargo team of experts, advanced equipment, and storage facilities allow us to handle any type of cargo quickly, reliably and safely<br></p>',
        banner_image: 'assets/images/product-categories-page/product-banner_image-new.jpg',
      },
    ];

    /*---------product category items--------*/
    productCategoryData=[
      {
        id: '1',
        thumb_view_type:"slider",
        thumb_btn_redirect:"on",
        thumb_title: 'General Freight',
        thumb_images_visibility:'',
        thumb_security_info:'1',
        thumb_images: [
          'assets/images/product-categories-page/product-1.jpg',
          'assets/images/product-categories-page/product-2.jpg',
          'assets/images/product-categories-page/product-3.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p>Experience the most reliable global distribution air cargo service for general freight on all SriLankan Airlines flights. Register here (link) to make instant reservations online or contact your nearest SriLankan Cargo Office for further assistance.<br></p>',
      },
      {
        id: '2',
        thumb_view_type:"slider",
        thumb_btn_redirect:"on",
        thumb_title: 'Dangerous Goods',
        thumb_images_visibility:'',
        thumb_security_info:'1',
        thumb_images: [
          'assets/images/product-categories-page/product-1.jpg',
          'assets/images/product-categories-page/product-2.jpg',
          'assets/images/product-categories-page/product-3.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p>Our team of experts is trained in accordance with IATA laws and regulations to provide the safest and the most secure carriage of dangerous air cargo, complying with all international standards, regulations, and requirements.&nbsp;&nbsp;<br></p>',
      },
      {
        id: '3',
        thumb_view_type:"slider",
        thumb_btn_redirect:"on",
        thumb_title: 'Live Animals',
        thumb_images_visibility:'',
        thumb_security_info:'1',
        thumb_images: [
          'assets/images/product-categories-page/product-1.jpg',
          'assets/images/product-categories-page/product-2.jpg',
          'assets/images/product-categories-page/product-3.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p>We regularly move beloved pets,other valuable livestock, and live animals including birds, fish and more! Your precious live cargo will enjoy the best possible care and handling, complying with all IATA standards for comfort, feeding, hygiene, safety and beyond. We’re also able to assist you with certification and documentation for the movement of live animals across international borders, worldwide.<br></p>',
      },
      {
        id: '4',
        thumb_view_type:"slider",
        thumb_btn_redirect:"on",
        thumb_title: 'Perishables ',
        thumb_images_visibility:'',
        thumb_security_info:'1',
        thumb_images: [
          'assets/images/product-categories-page/product-1.jpg',
          'assets/images/product-categories-page/product-2.jpg',
          'assets/images/product-categories-page/product-3.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p>Our team of experts worldwide is fully-equipped, end-to-end, to ensure that your perishables, including fish, meat, dairy, fruit, vegetables and more, arrive in the freshest form.&nbsp;<br></p>',
      },
      {
        id: '5',
        thumb_view_type:"slider",
        thumb_btn_redirect:"on",
        thumb_title: 'Valuables',
        thumb_images_visibility:'',
        thumb_security_info:'1',
        thumb_images: [
          'assets/images/product-categories-page/product-3.jpg',
          'assets/images/product-categories-page/product-1.jpg',
          'assets/images/product-categories-page/product-2.jpg',
         
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p>We’re experts in the secure carriage of valuable items, including banknotes, jewellery and gemstones. From acceptance to final delivery at the destination, SriLankan Cargo provides seamless secure carriage, end-to-end, including high-security storage areas and constant surveillance for maximum trust and security.&nbsp;<br></p>',
      },
      {
        id: '6',
        thumb_view_type:"slider",
        thumb_btn_redirect:"on",
        thumb_title: 'Vulnerables ',
        thumb_images_visibility:'',
        thumb_security_info:'1',
        thumb_images: [
          'assets/images/product-categories-page/product-2.jpg',
          'assets/images/product-categories-page/product-1.jpg',
          'assets/images/product-categories-page/product-3.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p>Your vulnerable items such as mobile phones, cameras and other semiprecious goods will receive exceptional care and extra attention from our team of experts, ensuring safe and secure movement, globally.&nbsp;&nbsp;<br></p>',
      }
    ]
    thumbsGalleryConfig: SwiperOptions = {
      spaceBetween: 10,
      navigation: true,
    };
  constructor(private contentServices: ContentServices,config: NgbModalConfig) { 
    config.backdrop = 'static';
    config.keyboard = false;
  }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP008',
    CompoentList: ['COM045','COM046'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.productCategoriesBanner = JSON.parse(result[0].subComponent);
      this.productCategoryData = JSON.parse(result[1].subComponent);
      this.productCategoryData.forEach(ele => {
        ele.thumb_images=ele.thumb_images.toString().split(',')
      });
    });
  }

}
