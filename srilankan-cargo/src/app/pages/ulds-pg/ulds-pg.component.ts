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


    
  constructor() { }

  ngOnInit(): void {
  }

}
