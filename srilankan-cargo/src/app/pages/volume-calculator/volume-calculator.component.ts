import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-volume-calculator',
  templateUrl: './volume-calculator.component.html',
  styleUrls: ['./volume-calculator.component.scss']
})
export class VolumeCalculatorComponent implements OnInit {
 
     /*-----Main Banner-----------*/
     volumeCalculator = [
      {
        id: '1',
        banner_heading: 'Volume Calculator',
        banner_desc:
          "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and ",
        banner_image: 'assets/images/volume-calculator/product-banner.jpg',
      },
    ];
  constructor() { }

  ngOnInit(): void {
  }

}
