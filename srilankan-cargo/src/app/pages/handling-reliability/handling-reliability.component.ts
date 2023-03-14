import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-handling-reliability',
  templateUrl: './handling-reliability.component.html',
  styleUrls: ['./handling-reliability.component.scss']
})
export class HandlingReliabilityComponent implements OnInit {

    /*-----Main Banner-----------*/
    handlingReliabilityBanner = [
      {
        id: '1',
        banner_heading: 'Handling Reliability',
        banner_desc:
          'SriLankan Cargo, the sole ground handler at the Bandaranaike International Airport, consistently maintains 99.99%+ performance reliability, ensuring fast, reliable and safe transportation of cargo.',
        banner_image: 'assets/images/cargo-center/product-banner.jpg',
      },
    ];




  constructor() { }

  ngOnInit(): void {
  }

}
