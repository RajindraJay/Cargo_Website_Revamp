import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ContentServices } from 'src/content.service';
import { valHooks } from 'jquery';
import {
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  merge,
  Observable,
  OperatorFunction,
  Subject,
} from 'rxjs';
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
  @Input() data: any;
  departure_airports: { name: string; code: string }[] = [];
  arival_airports: { name: string; code: string }[] = [];

  /*----find schedule-----------*/
  states = [{ name: 'Abu Dhabi - United Arab Emirates', code: 'AUH' }];

  /*-----origin dropdown handler-----*/
  modelOrigin: any;
  @ViewChild('instance', { static: true }) instanceOrigin: any;
  originFocus$ = new Subject<string>();
  originClick$ = new Subject<string>();

  getOnChangeValue() {}

  searchOrigin: OperatorFunction<string, readonly string[]> = (
    text$: Observable<string>
  ) => {
    const debouncedText$ = text$.pipe(
      debounceTime(200),
      distinctUntilChanged()
    );
    const clicksWithClosedPopup$ = this.originClick$.pipe(
      filter(() => !this.instanceOrigin.isPopupOpen())
    );
    const inputFocus$ = this.originFocus$;

    return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
      map((term) =>
        (term === ''
          ? this.departure_airports.map((d) => d.name + ' (' + d.code + ')')
          : this.departure_airports
              .filter(
                (v) =>
                  v.name.toLowerCase().indexOf(term.toLowerCase()) > -1 ||
                  v.code.toLowerCase().indexOf(term.toLowerCase()) > -1
              )
              .map((d) => d.name + ' (' + d.code + ')')
        ).slice(0, 10)
      )
    );
  };

  /*-----destination dropdown handler-------*/
  modelDestination: any;
  @ViewChild('instance', { static: true }) instanceDestination: any;
  destinationFocus$ = new Subject<string>();
  destinationClick$ = new Subject<string>();

  searchDestination: OperatorFunction<string, readonly string[]> = (
    text$: Observable<string>
  ) => {
    const debouncedText$ = text$.pipe(
      debounceTime(200),
      distinctUntilChanged()
    );
    const clicksWithClosedPopup$ = this.destinationClick$.pipe(
      filter(() => !this.instanceDestination.isPopupOpen())
    );
    const inputFocus$ = this.destinationFocus$;

    return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
      map((term) =>
        (term === ''
          ? this.arival_airports.map((d) => d.name + ' (' + d.code + ')')
          : this.arival_airports
              .filter(
                (v) =>
                  v.name.toLowerCase().indexOf(term.toLowerCase()) > -1 ||
                  v.code.toLowerCase().indexOf(term.toLowerCase()) > -1
              )
              .map((d) => d.name + ' (' + d.code + ')')
        ).slice(0, 10)
      )
    );
  };

  /*---------Date picker handlers----*/
  modelDatePicker: any;

  /*------flight schedule button label-----*/
  findScheduleBtn: any;

  constructor(private router: Router,private contentServices: ContentServices) {
    this.departure_airports = gettdepartureairports();
  }

  ngOnInit(): void {
    this.findScheduleBtn = this.flightScheduleChangeBtnLabel();
  }

  get_arrivalairports(depcode: any) {
    var departSplitArr = depcode.split(' (');
    if (departSplitArr[1] != null) {
      this.arival_airports = getarrivalairports(departSplitArr[1].substr(0, 3));
    }
  }

  findSchedule() {
    const routeParams = {
      origin: this.modelOrigin,
      destination: this.modelDestination,
      date: new Date(
        this.modelDatePicker.year,
        this.modelDatePicker.month - 1,
        this.modelDatePicker.day
      ),
    };
    this.contentServices.setMessage("Find Schedule");
    this.router.navigate(['/about-us/flight-schedule', routeParams]);
  }

  flightScheduleChangeBtnLabel() {
    if (window.innerWidth < 1000) {
      return 'Find';
    } else {
      return 'Find Schedule';
    }
  }

  /**-----Redirect buttons for button widgets at the home  page---------*/
  redirectTo(route: string) {
    if (typeof route !== 'undefined') {
      if (route.includes('http')) {
        //window.location.replace(route)
        window.open(route, '_blank');
      } else {
        this.router.navigate([route]);
      }
    }
  }
}
