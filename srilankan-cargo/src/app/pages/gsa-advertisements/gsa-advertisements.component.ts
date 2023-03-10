import { Component, OnInit } from '@angular/core';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
@Component({
  selector: 'app-gsa-advertisements',
  templateUrl: './gsa-advertisements.component.html',
  styleUrls: ['./gsa-advertisements.component.scss']
})
export class GsaAdvertisementsComponent implements OnInit {
    /*-----Main Banner-----------*/
    gsaAdBanner = [
      {
        id: '1',
        banner_heading: 'GSA Advertisements',
        banner_desc:
          '<p>SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.<br></p>',
        banner_image: 'assets/images/gsa-advertisements/product-banner.jpg',
      },
    ];

    public page = 2;
    public pageLabel!: string;

  constructor() {
    pdfDefaultOptions.assetsFolder = 'assets/ng-pdf-config';
   }

  ngOnInit(): void {
  }

}
