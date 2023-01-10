import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-flight-schedule',
  templateUrl: './flight-schedule.component.html',
  styleUrls: ['./flight-schedule.component.scss']
})
export class FlightScheduleComponent implements OnInit {
     /*-----Main Banner-----------*/
     flightScheduleBannerData = [
      {
        id: '1',
        banner_heading: 'Cargo Flight Schedule',
        banner_desc:
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.<br></p>',
        banner_image: '/assets/images/flight-schedule/net-3.jpg',
      },
    ];

  constructor() { }

  ngOnInit(): void {
  }

}
