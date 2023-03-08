import { DecimalPipe } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap';
import { valHooks } from 'jquery';
import { debounceTime, distinctUntilChanged, filter, map, merge, Observable, OperatorFunction, Subject } from 'rxjs';
import { ContentServices } from 'src/content.service';
import { environment } from 'src/environments/environment';
import { JwtHelperService } from '@auth0/angular-jwt';
declare let $: any;
@Component({
  selector: 'app-flight-schedule',
  templateUrl: './flight-schedule.component.html',
  styleUrls: ['./flight-schedule.component.scss'],
  providers: [ DecimalPipe]
})
export class FlightScheduleComponent implements OnInit {
  /*-----Main Banner-----------*/
  flightScheduleBannerData = [
    {
      id: '1',
      banner_heading: 'Cargo Flight Schedule',
      banner_desc:
        '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.<br></p>',
      banner_image: 'assets/images/flight-schedule/net-3.jpg',
    },
  ];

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

  countries: { dateOfOperation: any; flightNumber: any, flightType: any, flightRegistration: any, depatureAirportCode: any, arrivalAirportCode: any, scheduleTimeOfDepature: any, scheduleTimeOfArrival: any }[] = [];
  /*-----origin dropdown handler-----*/
  modelOrigin: any
  @ViewChild('instance', { static: true }) instanceOrigin: any;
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
  modelDestination: any
  @ViewChild('instance', { static: true }) instanceDestination: any;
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
  modelDatePicker: any


  /*------API Flight Data----*/
  flightdata: any = {
    depatureAiport: 'CMB',
    arrivalAirport: 'MEL',
    date: '2023-01-30'
  };

  constructor( private contentService: ContentServices, private http: HttpClient) {
    
  }

  async ngOnInit(): Promise<void> {
    let token: any;
    token = await this.contentService.requestToken();
    console.log(token);
    let local_token = localStorage.getItem('token');
    // let value='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6Im15Q2xpZW50SWQiLCJuYmYiOjE2NzU2ODA4OTcsImV4cCI6MTY3NjI4NTY5NywiaWF0IjoxNjc1NjgwODk3fQ.Ha-1WapoupxDASJVN9N2APb8ICWlANgbKXOgJN-iKWQ';
    console.log(local_token); // "value stored in localStorage"
    // if(value!=null){
    //   const isExpired = this.jwtHelper.isTokenExpired(value);
    //   if (isExpired) {
    //     console.log('Token has expired');
    //   } else {
    //     console.log('Token is still valid');
    //   }
    // }

    $.getScript('../assets/scripts/flightSchedule-tb-config.js');
    // tkn = await this.contentService.getAPIToken().toPromise().then(res => res['token']);
    
    if (local_token!=null) {
      this.contentService.getFlightShedule(this.flightdata, local_token).subscribe((result) => {
        this.countries = result.map((val: { dateOfOperation: any; flightNumber: any; flightType: any; flightRegistration: any; depatureAirportCode: any; arrivalAirportCode: any; scheduleTimeOfDepature: any; scheduleTimeOfArrival: any; }) => ({ dateOfOperation: val.dateOfOperation, flightNumber: val.flightNumber, flightType: val.flightType, flightRegistration: val.flightRegistration, depatureAirportCode: val.depatureAirportCode, arrivalAirportCode: val.arrivalAirportCode, scheduleTimeOfDepature: val.scheduleTimeOfDepature, scheduleTimeOfArrival: val.scheduleTimeOfArrival }));
        console.log(result);
        console.log(this.countries);
      })
    }
    // console.log(tkn);
  }






}
