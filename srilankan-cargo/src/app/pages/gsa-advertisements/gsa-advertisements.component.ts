import { Component, OnInit } from '@angular/core';
import { PDFProgressData } from 'ng2-pdf-viewer/src/app/pdf-viewer/pdf-viewer.module';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
import { ContentServices } from 'src/content.service';
@Component({
  selector: 'app-gsa-advertisements',
  templateUrl: './gsa-advertisements.component.html',
  styleUrls: ['./gsa-advertisements.component.scss'],
})
export class GsaAdvertisementsComponent implements OnInit {
  reload = true;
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


  /**----------GSA Advertisements------- */
  gsaAdData = [
    {
      id: '1',
      gsaAdertisements:"assets/pdf/gsa-advertisements/sample.pdf"
    }
  ];

  constructor(private contentServices: ContentServices) {
    pdfDefaultOptions.assetsFolder = 'assets/ng-pdf-config';
  }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM071','COM072'],
    LanguageCode: 'CLG001',
  };
  pdfView = false;

  ngOnInit(): void {
    setTimeout(() => (this.pdfView = true), 10);
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.gsaAdBanner = JSON.parse(result[0].subComponent);
      this.gsaAdData = JSON.parse(result[1].subComponent);
    });
  }


}
