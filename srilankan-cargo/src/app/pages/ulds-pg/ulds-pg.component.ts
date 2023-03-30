import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-ulds-pg',
  templateUrl: './ulds-pg.component.html',
  styleUrls: ['./ulds-pg.component.scss']
})
export class UldsPgComponent implements OnInit {
    /*-----Main Banner-----------*/
    uldsBanner = [
      {
        id: '1',
        banner_heading: 'ULDs',
        banner_desc:
          '<p>SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.<br></p>',
        banner_image: 'assets/images/ulds-page/product-banner.jpg',
      },
    ];


        /*---------product category items--------*/
        uldData=[
         {
          label:"LD9 (AMF Series)",
          desc:"Full width container suitable for wide-bodied aircraft",
          uld_img:"assets/images/ulds-page/product-3.png",
          volume_val:"14.5 cubic metres",
          stw_val:"275 kgs",
          mgw_val:"5,000 kgs"
         },
         {
          label:"LD3 (AKE Series)",
          desc:"Half width lower deck container suitable for wide-bodied aircraft (A340, A330)",
          uld_img:"assets/images/ulds-page/product-4.png",
          volume_val:"4.3 cubic metres",
          stw_val:"80 kgs",
          mgw_val:"1,587 kgs"
         },
         {
          label:"LD6 (ALF Series)",
          desc:"Full width lower deck container for wide-bodied aircraft (A340, A330)",
          uld_img:"assets/images/ulds-page/product-5.png",
          volume_val:"8.7 cubic metres",
          stw_val:"160 kgs",
          mgw_val:"3,174 kgs"
         },
         {
          label:"PMC",
          desc:"Full width pallet with net, suitable for wide-bodied aircraft(A340, A330, AN12F, Light Cargo up to 92)",
          uld_img:"assets/images/ulds-page/product-6.png",
          volume_val:"10.9 cubic metres",
          stw_val:"115 kgs",
          mgw_val:"5,103 kgs"
         }
        ]



  constructor(private contentServices: ContentServices) { }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM069','COM070'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.uldsBanner = JSON.parse(result[0].subComponent);
      this.uldData = JSON.parse(result[1].subComponent);
    });
  }

}
