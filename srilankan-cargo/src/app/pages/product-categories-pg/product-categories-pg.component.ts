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
          '<p>SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.<br></p>',
        banner_image: 'assets/images/product-categories-page/product-banner.jpg',
      },
    ];

    /*---------product category items--------*/
    productCategoryData=[
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'General Freight',
        thumb_images_visibility:'',
        thumb_images: [
          'assets/images/product-categories-page/product-1.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p><span style="font-family: Helvetica;">the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Dangerous Goods',
        thumb_images_visibility:'',
        thumb_images: [
          'assets/images/product-categories-page/product-2.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Dangerous Goods',
        thumb_images_visibility:'',
        thumb_images: [
          'assets/images/product-categories-page/product-3.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Perishables ',
        thumb_images_visibility:'',
        thumb_images: [
          'assets/images/product-categories-page/product-1.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Valuables',
        thumb_images_visibility:'',
        thumb_images: [
          'assets/images/product-categories-page/product-2.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Vulnerables ',
        thumb_images_visibility:'',
        thumb_images: [
          'assets/images/product-categories-page/product-3.jpg',
        ],
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_visibility:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_visibility:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_btn_two_icon_visibility:'',
        thumb_content:'<p><span style="font-family: Helvetica;">Our all new A330-300s come with a range of novelties where the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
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
