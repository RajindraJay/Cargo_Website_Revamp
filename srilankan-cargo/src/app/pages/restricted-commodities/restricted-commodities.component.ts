import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-restricted-commodities',
  templateUrl: './restricted-commodities.component.html',
  styleUrls: ['./restricted-commodities.component.scss']
})
export class RestrictedCommoditiesComponent implements OnInit {

  /*-----Main Banner-----------*/
     restrictedCommoditiesBanner = [
      {
        id: '1',
        banner_heading: 'Restricted Commodities',
        banner_desc:
          "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and ",
        banner_image: 'assets/images/restricted-commodities/product-banner.jpg',
      },
    ];

  constructor() { }

  ngOnInit(): void {
  }

}
