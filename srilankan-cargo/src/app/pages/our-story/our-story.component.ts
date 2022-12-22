import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-story',
  templateUrl: './our-story.component.html',
  styleUrls: ['./our-story.component.scss']
})
export class OurStoryComponent implements OnInit {
   /*-----Main Banner-----------*/
   ourStoryBannerData = [
    {
      id: '1',
      banner_heading: 'SriLankan Cargo',
      banner_desc:
        'SriLankan Cargo, the cargo arm of SriLankan Airlines, the National Carrier Sri Lanka, is rapidly expanding its modern Airbus fleet and currently operates with 27 aircrafts, comprising 7 A330-300, 7 A330-200, 7 A320-321 and 6 A320-321 Neo aircrafts.SriLankan Cargo, the ‘Hub in the Ocean” provides convenient connections to its global route network of 111 destinations in 48 countries in Europe, the Middle East, South Asia, Southeast Asia, the Far East, North America and Australia and is a vital link in the supply chain of leading brand named product manufacturers who depend on speedy and reliable delivery in a world of ‘just in time’ manufacturing. ',
      banner_image: '/assets/images/our-story/our-story.jpg',
    },
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
