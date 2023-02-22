import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-facilities',
  templateUrl: './facilities.component.html',
  styleUrls: ['./facilities.component.scss']
})
export class FacilitiesComponent implements OnInit {
    /*-----Main Banner-----------*/
    facilitiesBanner = [
      {
        id: '1',
        banner_heading: 'Facilities',
        banner_desc:
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.<br></p>',
        banner_image: 'assets/images/facilities/product-banner.jpg',
      },
    ];

  constructor() { }

  ngOnInit(): void {
  }

}
