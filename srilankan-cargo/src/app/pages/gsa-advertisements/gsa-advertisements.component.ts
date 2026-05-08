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

  isCollapsed: boolean[] = [];
  reload = true;
  /*-----Main Banner-----------*/
  gsaAdBanner = [
    {
      id: '1',
      banner_heading: 'GSA Advertisements',
      banner_desc:'',
      banner_image: 'assets/images/gsa-advertisements/product-banner.jpg',
    },
  ];


  /**----------GSA Advertisements------- */
  // gsaAdData = [
  //   {
  //     id: '1',
  //     gsaAdertisements:"assets/pdf/gsa-advertisements/sample.pdf"
  //   }
  // ];
  gsaAdData: any;
  panelOpenState: any;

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

    //this.isCollapsed = new Array(this.gsaAdData.length).fill(true);

  }
  toggleCollapse(pdfPath: string){
    const path = pdfPath;
    window.open(path);
    // this.isCollapsed[index] = !this.isCollapsed[index];
  }

  // downloadPDF(url: string){
  //   const link = document.createElement('a');
  //   link.href = url;
  //   const filename = url.split('/').pop();
  //   if (filename) {
  //     link.download = filename;
  //     link.click();
  //   }
  // }
  downloadPDF(url: string){
    window.open(url, '_blank');
    //window.location.href = url;
  }


}
