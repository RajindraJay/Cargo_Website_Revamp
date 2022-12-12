import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-widgets-flight-schedule',
  templateUrl: './widgets-flight-schedule.component.html',
  styleUrls: ['./widgets-flight-schedule.component.scss']
})
export class WidgetsFlightScheduleComponent implements OnInit {
  @Input() button_data: any
  constructor() { }

  ngOnInit(): void {
  }

}
