import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-special-services',
  templateUrl: './special-services.component.html',
  styleUrls: ['./special-services.component.scss']
})
export class SpecialServicesComponent implements OnInit {
  /*-----Main Banner-----------*/
  specialServicesBanner = [
    {
      id: '1',
      banner_heading: 'Special Services',
      banner_desc:
        '<p>Moving Your Needs On-Demand<br></p>',
      banner_image: 'assets/images/special-services/our-fleet-banner.jpg',
    },
  ];




  /*-----tabs section data-----*/
  specialServicesData=[
    {
      id: '1',
      thumb_view_type:"slider",
      thumb_btn_redirect:"on",
      thumb_title: 'Bag It Services',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/special-services-page/product-1.jpg',
        'assets/images/special-services-page/product-2.jpg',
        'assets/images/special-services-page/product-3.jpg',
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
      thumb_content:'<p>“Bag It” by SriLankan Cargo is a value added service offered to Walk-in Customers and Agents operating out of Colombo to airfreight shipments of personal belongings, gift items and samples to over 34 worldwide destinations.</p><p><br></p><p>It is a faster, cheaper and safer service to get shopping and personal belongings home and could be utilized by non-travelers as well. Electrical and electronic items, sealed/canned food and Ceramic/Noritake factory packed items are some of the other commodities that could also be included in the packages.</p><p>All related Airline and Customs formalities could be completed under one roof from Monday to Friday between 1000 – 1400 hours at the</p><p><br></p><p>SriLankan Airlines Cargo “Bag-It” Office</p><p>3G-17, Block 3,&nbsp;</p><p>BMICH,&nbsp;</p><p>Bauddhaloka Mawatha,</p><p>Colombo 07,&nbsp;</p><p>Sri Lanka.</p><p><br></p><p>For further information please contact</p><p>Hashir Mobile 071 021 3255</p><p>E mail hashir.mohamed@srilankan.com</p><div><br></div>',
    },
    {
      id: '1',
      thumb_view_type:"slider",
      thumb_btn_redirect:"on",
      thumb_title: 'UL-Express (ULX)',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/special-services-page/product-1.jpg',
        'assets/images/special-services-page/product-2.jpg',
        'assets/images/special-services-page/product-3.jpg',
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
      thumb_content:'<p>Urgent delivery? UL Express will provide airport-to-airport top-priority carriage with guaranteed upliftment! When speed and service matter the most, this product offers our customers with advantages such as late bookings, late acceptance, priority loading and guaranteed uplift basis.<br></p>',
    },
    {
      id: '1',
      thumb_view_type:"slider",
      thumb_btn_redirect:"on",
      thumb_title: 'Charter Flights',
      thumb_images_visibility:'',
      thumb_images: [
        'assets/images/special-services-page/product-1.jpg',
        'assets/images/special-services-page/product-2.jpg',
        'assets/images/special-services-page/product-3.jpg',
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
      thumb_content:'<p>Large or oversized shipment with special requirements? We can arrange a chartered flight specifically for you on demand.&nbsp;<br></p>',
    },

  ]
  constructor(private contentServices: ContentServices,config: NgbModalConfig) {
    config.backdrop = 'static';
    config.keyboard = false;
   }
   data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP011',
    CompoentList: ['COM047','COM048'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.specialServicesBanner = JSON.parse(result[0].subComponent);
      this.specialServicesData = JSON.parse(result[1].subComponent);
      this.specialServicesData.forEach(ele => {
        ele.thumb_images=ele.thumb_images.toString().split(',')
      });
    });
  }

}
