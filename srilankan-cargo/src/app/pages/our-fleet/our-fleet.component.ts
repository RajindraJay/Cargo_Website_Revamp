import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-fleet',
  templateUrl: './our-fleet.component.html',
  styleUrls: ['./our-fleet.component.scss']
})
export class OurFleetComponent implements OnInit {
    /*-----Main Banner-----------*/
    ourFleetBannerData = [
      {
        id: '1',
        banner_heading: 'Our Fleet',
        banner_desc:
          '<p>SriLankan Airlines currently has an all-Airbus fleet of 24 modern, sophisticated aircraft which includes<br>Twelve A330 (long haul)<br>Twelve A320/A321 aircraft (medium haul)</p>',
        banner_image: '/assets/images/our-fleet/our-fleet-banner.jpg',
      },
    ];

  constructor() { }

  ngOnInit(): void {
  }

}
