import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { debounceTime, distinctUntilChanged, filter, map, merge, Observable, OperatorFunction, Subject } from 'rxjs';
import { Router } from '@angular/router';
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
  departure_airports :{name: string, code: string}[] = [];
  arival_airports :{name: string, code: string}[] = [];


    /*----find schedule-----------*/
    // states = [
    //   'Alabama',
    //   'Alaska',
    //   'American Samoa',
    //   'Arizona',
    //   'Arkansas',
    //   'California',
    //   'Colorado',
    //   'Connecticut',
    //   'Delaware',
    //   'District Of Columbia',
    //   'Federated States Of Micronesia',
    //   'Florida',
    //   'Georgia',
    //   'Guam',
    //   'Hawaii',
    //   'Idaho',
    //   'Illinois',
    //   'Indiana',
    //   'Iowa',
    //   'Kansas',
    //   'Kentucky',
    //   'Louisiana',
    //   'Maine',
    //   'Marshall Islands',
    //   'Maryland',
    //   'Massachusetts',
    //   'Michigan',
    //   'Minnesota',
    //   'Mississippi',
    //   'Missouri',
    //   'Montana',
    //   'Nebraska',
    //   'Nevada',
    //   'New Hampshire',
    //   'New Jersey',
    //   'New Mexico',
    //   'New York',
    //   'North Carolina',
    //   'North Dakota',
    //   'Northern Mariana Islands',
    //   'Ohio',
    //   'Oklahoma',
    //   'Oregon',
    //   'Palau',
    //   'Pennsylvania',
    //   'Puerto Rico',
    //   'Rhode Island',
    //   'South Carolina',
    //   'South Dakota',
    //   'Tennessee',
    //   'Texas',
    //   'Utah',
    //   'Vermont',
    //   'Virgin Islands',
    //   'Virginia',
    //   'Washington',
    //   'West Virginia',
    //   'Wisconsin',
    //   'Wyoming',
    // ];

    states = [
      { name: "Abu Dhabi - United Arab Emirates", code: "AUH" },
    ];

       /*-----origin dropdown handler-----*/
       modelOrigin:any
       @ViewChild('instance', { static: true }) instanceOrigin:any;
       originFocus$ = new Subject<string>();
     originClick$ = new Subject<string>();
    //  searchOrigin: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
    //    const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
    //    const clicksWithClosedPopup$ = this.originClick$.pipe(filter(() => !this.instanceOrigin.isPopupOpen()));
    //    const inputFocus$ = this.originFocus$;

    //    return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
    //      map((term) =>
    //        (term === '' ? this.states : this.states.filter((v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1)).slice(0, 10),
    //      ),
    //    );
    //  };
    // searchOrigin: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
    //   const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
    //   const clicksWithClosedPopup$ = this.originClick$.pipe(filter(() => !this.instanceOrigin.isPopupOpen()));
    //   const inputFocus$ = this.originFocus$;

    //   return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
    //     map((term) =>
    //       (term === '' ? this.states.map(s => s.name) : this.states.filter((v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1).map(s => s.name)).slice(0, 10),
    //     ),
    //   );
    // };

    searchOrigin: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
      const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
      const clicksWithClosedPopup$ = this.originClick$.pipe(filter(() => !this.instanceOrigin.isPopupOpen()));
      const inputFocus$ = this.originFocus$;

      return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
        map((term) =>
          (term === '' ? this.departure_airports.map(d => d.name + ' (' + d.code + ')') :
           this.departure_airports.filter((v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1 || v.code.toLowerCase().indexOf(term.toLowerCase()) > -1)
                                   .map(d => d.name + ' (' + d.code + ')')).slice(0, 10),
        ),
      );
    };


     /*-----destination dropdown handler-------*/
     modelDestination:any
     @ViewChild('instance', { static: true }) instanceDestination:any;
     destinationFocus$ = new Subject<string>();
   destinationClick$ = new Subject<string>();
  //  searchDestination: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
  //    const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
  //    const clicksWithClosedPopup$ = this.destinationClick$.pipe(filter(() => !this.instanceOrigin.isPopupOpen()));
  //    const inputFocus$ = this.destinationFocus$;

  //    return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
  //      map((term) =>
  //        (term === '' ? this.states : this.states.filter((v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1)).slice(0, 10),
  //      ),
  //    );
  //  };
  // searchDestination: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
  //   const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
  //   const clicksWithClosedPopup$ = this.destinationClick$.pipe(filter(() => !this.instanceDestination.isPopupOpen()));
  //   const inputFocus$ = this.destinationFocus$;

  //   return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
  //     map((term) =>
  //       (term === '' ? this.states.map(s => s.name) : this.states.filter((v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1).map(s => s.name)).slice(0, 10),
  //     ),
  //   );
  // };

  searchDestination: OperatorFunction<string, readonly string[]> = (text$: Observable<string>) => {
    const debouncedText$ = text$.pipe(debounceTime(200), distinctUntilChanged());
    const clicksWithClosedPopup$ = this.destinationClick$.pipe(filter(() => !this.instanceDestination.isPopupOpen()));
    const inputFocus$ = this.destinationFocus$;

    return merge(debouncedText$, inputFocus$, clicksWithClosedPopup$).pipe(
      map((term) =>
        (term === '' ? this.arival_airports.map(d => d.name + ' (' + d.code + ')') :
         this.arival_airports.filter((v) => v.name.toLowerCase().indexOf(term.toLowerCase()) > -1 || v.code.toLowerCase().indexOf(term.toLowerCase()) > -1)
                                 .map(d => d.name + ' (' + d.code + ')')).slice(0, 10),
      ),
    );
  };

   /*---------Date picker handlers----*/
   modelDatePicker:any

   /*------flight schedule button label-----*/
   findScheduleBtn:any

  constructor(private router:Router) {
    this.departure_airports = gettdepartureairports();
    // this.get_arrivalairports("AUH");

  }

  ngOnInit(): void {
    this.findScheduleBtn=this.flightScheduleChangeBtnLabel();

  }

  get_arrivalairports(depcode: any) {
    console.log(depcode)

    var departSplitArr=depcode.split(" (");
    if(departSplitArr[1]!=null){
      console.log(departSplitArr[1].substr(0,3));
      this.arival_airports = getarrivalairports(departSplitArr[1].substr(0,3));
      console.log(this.arival_airports)
    }
  }

  test(val:any){

      var departSplitArr=val.split(" (");
      if(departSplitArr[1]!=null){
        console.log(departSplitArr[1].substr(0,3));
      }



  }

  flightScheduleChangeBtnLabel(){
    if(window.innerWidth<1000){
      return "Find"
    }else{
      return "Find Schedule"
    }
  }


  /**-----Redirect buttons for button widgets---------*/
  redirectTo(route:string){
   
    if(typeof route !== "undefined"){
      if(route.includes("http")){
        window.location.replace(route)

      }else{
        this.router.navigate([route])
      }
      
    }
  }

}
