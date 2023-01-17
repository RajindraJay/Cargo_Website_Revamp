import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-categories-pg',
  templateUrl: './product-categories-pg.component.html',
  styleUrls: ['./product-categories-pg.component.scss']
})
export class ProductCategoriesPgComponent implements OnInit {
    /*-----Main Banner-----------*/
    productCategoriesBanner = [
      {
        id: '1',
        banner_heading: 'Product Categories',
        banner_desc:
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.<br></p>',
        banner_image: 'assets/images/product-categories-page/product-banner.jpg',
      },
    ];

  constructor() { }

  ngOnInit(): void {
  }

}
