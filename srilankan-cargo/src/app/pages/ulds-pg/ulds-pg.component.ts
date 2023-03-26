import { Component, OnInit } from '@angular/core';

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
          desc:"Full width container suitable for wide-bodied aircraft (resricted to 4625 kgs for A310 and A300 aircraft)",
          uld_img:"assets/images/product-categories-page/product-3.jpg",
          volume:"14.5 cubic metres",
          std_weight:"275 Kg",
          max_gross_weight:"5,000 Kg"
         },
         {
          label:"LD3 (AKE Series)",
          desc:"Half width lower deck container suitable for wide-bodied aircraft (A340, A330)",
          uld_img:"assets/images/product-categories-page/product-3.jpg",
          volume:"4.3 cubic metres",
          std_weight:"80 Kg",
          max_gross_weight:"1,587 Kg"
         },
         {
          label:"LD6 (ALF Series)",
          desc:"Full width lower deck container for wide-bodied aircraft (A340, A330)",
          uld_img:"assets/images/product-categories-page/product-3.jpg",
          volume:"8.7 cubic metres",
          std_weight:"160 Kg",
          max_gross_weight:"3,174 Kg"
         },
         {
          label:"PMC",
          desc:'Full width pallet with net, suitable for wide-bodied aircraft (A340, A330, AN12F, Light Cargo up to 92")',
          uld_img:"assets/images/product-categories-page/product-3.jpg",
          volume:"10.9 cubic metres",
          std_weight:"115 Kg",
          max_gross_weight:"5,103 Kg"
         }
        ]



  constructor() { }

  ngOnInit(): void {
  }

}
