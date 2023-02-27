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
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl. <br></p>',
        banner_image: 'assets/images/cargo-center/product-banner.jpg',
      },
    ];

   
  

  constructor() { }

  ngOnInit(): void {
  }

}
