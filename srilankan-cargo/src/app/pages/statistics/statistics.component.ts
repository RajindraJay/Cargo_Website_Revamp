import { Component, OnInit } from '@angular/core';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent implements OnInit {

   /*-----Main Banner-----------*/
   statisticsBannerData = [
    {
      id: '1',
      banner_heading: 'Statistics',
      banner_desc:
        'Launched in 1979, Sri Lanka’s National Carrier is an award winning airline with a solid reputation for service, comfort, safety, reliability, and punctuality.',
      banner_image: 'assets/images/about-srilankan-cargo/intro-image.jpg',
    },
  ];


  /**------test pdf location------ */
  pdf_location="../../assets/pdf/our-fleet/Seatmap-A350.pdf"

  constructor() {
    pdfDefaultOptions.assetsFolder = 'bleeding-edge';
   }

  ngOnInit(): void {
  }

}
