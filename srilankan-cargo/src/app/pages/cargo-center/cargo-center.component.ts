import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cargo-center',
  templateUrl: './cargo-center.component.html',
  styleUrls: ['./cargo-center.component.scss']
})
export class CargoCenterComponent implements OnInit {
     /*-----Main Banner-----------*/
     cargoCenterBanner = [
      {
        id: '1',
        banner_heading: 'Cargo Center',
        banner_desc:
          '<p>The Hub in the Ocean, our Cargo Centre which is conveniently located in the premises of the Bandaranaike International Airport with an impressive storage space of over 25,000 square meters has an unparalleled advantage of being strategically positioned in the Indian Ocean between the commercial centers of the East and West. <br></p>',
        banner_image: 'assets/images/product-categories-page/product-banner.jpg',
      },
    ];

  constructor() { }

  ngOnInit(): void {
  }

}
