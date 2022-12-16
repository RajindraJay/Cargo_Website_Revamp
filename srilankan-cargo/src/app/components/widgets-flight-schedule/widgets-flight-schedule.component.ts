import { Component, Input, OnInit } from '@angular/core';

//get departure airport details
declare function gettdepartureairports(): any;

//get departure airport details
declare function getarrivalairports(data: any): any;

@Component({
  selector: 'app-widgets-flight-schedule',
  templateUrl: './widgets-flight-schedule.component.html',
  styleUrls: ['./widgets-flight-schedule.component.scss'],
})
export class WidgetsFlightScheduleComponent implements OnInit {

  @Input() button_data: any;
  @Input() data:any;
  departure_airports = [];
  arival_airports = [];

  constructor() {
    this.departure_airports = gettdepartureairports();
  }

  ngOnInit(): void {}

  get_arrivalairports(depcode: any) {
    this.arival_airports = getarrivalairports(depcode);
  }
  
}
