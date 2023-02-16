import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { debounceTime, distinctUntilChanged, filter, map, merge, Observable, OperatorFunction, Subject } from 'rxjs';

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


    /*----find schedule-----------*/
    states = [
      'Alabama',
      'Alaska',
      'American Samoa',
      'Arizona',
      'Arkansas',
      'California',
      'Colorado',
      'Connecticut',
      'Delaware',
      'District Of Columbia',
      'Federated States Of Micronesia',
      'Florida',
      'Georgia',
      'Guam',
      'Hawaii',
      'Idaho',
      'Illinois',
      'Indiana',
      'Iowa',
      'Kansas',
      'Kentucky',
      'Louisiana',
      'Maine',
      'Marshall Islands',
      'Maryland',
      'Massachusetts',
      'Michigan',
      'Minnesota',
      'Mississippi',
      'Missouri',
      'Montana',
      'Nebraska',
      'Nevada',
      'New Hampshire',
      'New Jersey',
      'New Mexico',
      'New York',
      'North Carolina',
      'North Dakota',
      'Northern Mariana Islands',
      'Ohio',
      'Oklahoma',
      'Oregon',
      'Palau',
      'Pennsylvania',
      'Puerto Rico',
      'Rhode Island',
      'South Carolina',
      'South Dakota',
      'Tennessee',
      'Texas',
      'Utah',
      'Vermont',
      'Virgin Islands',
      'Virginia',
      'Washington',
      'West Virginia',
      'Wisconsin',
      'Wyoming',
    ];

       /*-----origin dropdown handler-----*/
       modelOrigin:any
       @ViewChild('instance', { static: true }) instanceOrigin:any;
       originFocus$ = new Subject<string>();
     originClick$ = new Subject<string>();
     searchOrigin: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
       const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
       const clicksWithClosedPopup$ = this.originClick$.pipe(filter(() => !this.instanceOrigin.isPopupOpen()));
       const inputFocus$ = this.originFocus$;
   
       return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
         map((term) =>
           (term === '' ? this.states : this.states.filter((v) => v.toLowerCase().indexOf(term.toLowerCase()) > -1)).slice(0, 10),
         ),
       );
     };
   
     /*-----destination dropdown handler-------*/
     modelDestination:any
     @ViewChild('instance', { static: true }) instanceDestination:any;
     destinationFocus$ = new Subject<string>();
   destinationClick$ = new Subject<string>();
   searchDestination: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
     const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
     const clicksWithClosedPopup$ = this.destinationClick$.pipe(filter(() => !this.instanceOrigin.isPopupOpen()));
     const inputFocus$ = this.destinationFocus$;
   
     return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
       map((term) =>
         (term === '' ? this.states : this.states.filter((v) => v.toLowerCase().indexOf(term.toLowerCase()) > -1)).slice(0, 10),
       ),
     );
   };
   
   /*---------Date picker handlers----*/
   modelDatePicker:any

   /*------flight schedule button label-----*/
   findScheduleBtn:any

  constructor() {
    this.departure_airports = gettdepartureairports();
  }

  ngOnInit(): void {
    this.findScheduleBtn=this.flightScheduleChangeBtnLabel();
   
  }

  get_arrivalairports(depcode: any) {
    this.arival_airports = getarrivalairports(depcode);
  }

  flightScheduleChangeBtnLabel(){
    if(window.innerWidth<1000){
      return "Find"
    }else{
      return "Find Schedule"
    }
  }
  
}
