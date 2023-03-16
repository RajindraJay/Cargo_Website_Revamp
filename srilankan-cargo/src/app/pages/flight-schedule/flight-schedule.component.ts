import { DecimalPipe } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {
  AfterViewInit,
  Component,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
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
import { ContentServices } from 'src/content.service';
import { environment } from 'src/environments/environment';
import { JwtHelperService } from '@auth0/angular-jwt';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
declare let $: any;

//get departure airport details
declare function gettdepartureairports(): any;

//get departure airport details
declare function getarrivalairports(data: any): any;

@Component({
  selector: 'app-flight-schedule',
  templateUrl: './flight-schedule.component.html',
  styleUrls: ['./flight-schedule.component.scss'],
  providers: [DecimalPipe],
})
export class FlightScheduleComponent implements AfterViewInit {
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

  countries: {
    dateOfOperation: any;
    flightNumber: any;
    flightType: any;
    flightRegistration: any;
    depatureAirportCode: any;
    arrivalAirportCode: any;
    scheduleTimeOfDepature: any;
    scheduleTimeOfArrival: any;
  }[] = [];

  
  departure_airports :{name: string, code: string}[] = [];
  arival_airports :{name: string, code: string}[] = [];

  /*-----origin dropdown handler-----*/
  modelOrigin: any;
  @ViewChild('instance', { static: true }) instanceOrigin: any;
  originFocus$ = new Subject<string>();
  originClick$ = new Subject<string>();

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
  modelDestination: any;
  @ViewChild('instance', { static: true }) instanceDestination: any;
  destinationFocus$ = new Subject<string>();
  destinationClick$ = new Subject<string>();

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
  modelDatePicker: any;

  /*------API Flight Data----*/
  flightdata: any = {
    depatureAiport: 'CMB',
    arrivalAirport: 'MEL',
    date: '2023-01-30',
  };

  //Flight schedule data
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  flight_schedule = [
    {
      arrivalAirportCode: 'MEL',
      dateOfOperation: '2023-01-30',
      depatureAirportCode: 'CMB',
      flightNumber: 'UL 0604',
      flightRegistration: '4R-ALP',
      flightType: 'A330',
      scheduleTimeOfArrival: 'Jan 31 2023 3:55PM',
      scheduleTimeOfDepature: 'Jan 31 2023 12:30AM',
    },
    {
      arrivalAirportCode: 'MEL',
      dateOfOperation: '2023-01-30',
      depatureAirportCode: 'DEX',
      flightNumber: 'UL 0604',
      flightRegistration: '4R-ALP',
      flightType: 'A330',
      scheduleTimeOfArrival: 'Jan 31 2023 3:55PM',
      scheduleTimeOfDepature: 'Jan 31 2023 12:30AM',
    },
    {
      arrivalAirportCode: 'MEL',
      dateOfOperation: '2023-01-30',
      depatureAirportCode: 'CMB',
      flightNumber: 'UL 0604',
      flightRegistration: '4R-ALP',
      flightType: 'A330',
      scheduleTimeOfArrival: 'Jan 31 2023 3:55PM',
      scheduleTimeOfDepature: 'Jan 31 2023 12:30AM',
    },
    {
      arrivalAirportCode: 'MEL',
      dateOfOperation: '2023-01-30',
      depatureAirportCode: 'DEX',
      flightNumber: 'UL 0604',
      flightRegistration: '4R-ALP',
      flightType: 'A330',
      scheduleTimeOfArrival: 'Jan 31 2023 3:55PM',
      scheduleTimeOfDepature: 'Jan 31 2023 12:30AM',
    },
    {
      arrivalAirportCode: 'MEL',
      dateOfOperation: '2023-01-30',
      depatureAirportCode: 'CMB',
      flightNumber: 'UL 0604',
      flightRegistration: '4R-ALP',
      flightType: 'A330',
      scheduleTimeOfArrival: 'Jan 31 2023 3:55PM',
      scheduleTimeOfDepature: 'Jan 31 2023 12:30AM',
    },
    {
      arrivalAirportCode: 'MEL',
      dateOfOperation: '2023-01-30',
      depatureAirportCode: 'DEX',
      flightNumber: 'UL 0604',
      flightRegistration: '4R-ALP',
      flightType: 'A330',
      scheduleTimeOfArrival: 'Jan 31 2023 3:55PM',
      scheduleTimeOfDepature: 'Jan 31 2023 12:30AM',
    },
  ];
 
  dataSource = new MatTableDataSource(this.flight_schedule);
  displayedColumns: string[] = ['dateOfOperation', 'flightNumber', 'flightType', 'flightRegistration','depatureAirportCode','arrivalAirportCode','scheduleTimeOfDepature','scheduleTimeOfArrival'];
  
  origin: string = '';
  destination: string = '';
  shdate: any;

  constructor(
    private contentService: ContentServices,
    private http: HttpClient,
    private route: ActivatedRoute
  ) {
    this.departure_airports = gettdepartureairports();

  }
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  async ngOnInit(): Promise<void> {

    this.origin = this.route.snapshot.params['variable1'];
    this.destination = this.route.snapshot.params['variable2'];
    this.shdate = this.route.snapshot.params['variable3'];


    const date = new Date(this.shdate);

    let originValue = this.origin ?? '';
    let destValue = this.destination ?? '';

    this.modelDatePicker={ year: date.getFullYear(), month: date.getMonth()+1, day: date.getDate() };

    if(originValue!=='' && destValue!==''){
      this.modelOrigin = this.origin;
      this.get_arrivalairports(this.origin);
      this.modelDestination = this.destination;
      // this.modelDatePicker = { year: 2023, month: 3, day: 30 };
      // this.modelDatePicker = { year: 2023, month: 3, day: 28 };
      // this.modelDatePicker=this.shdate;
      // this.modelDatePicker=this.date;
    }
    else{
      console.log("Origin Empty");
    }

    
    let token: any;
    token = await this.contentService.requestToken();

    let local_token = localStorage.getItem('token');

    $.getScript('../assets/scripts/flightSchedule-tb-config.js');

    if (local_token != null) {
      this.contentService
        .getFlightShedule(this.flightdata, local_token)
        .subscribe((result) => {
          this.countries = result.map(
            (val: {
              dateOfOperation: any;
              flightNumber: any;
              flightType: any;
              flightRegistration: any;
              depatureAirportCode: any;
              arrivalAirportCode: any;
              scheduleTimeOfDepature: any;
              scheduleTimeOfArrival: any;
            }) => ({
              dateOfOperation: val.dateOfOperation,
              flightNumber: val.flightNumber,
              flightType: val.flightType,
              flightRegistration: val.flightRegistration,
              depatureAirportCode: val.depatureAirportCode,
              arrivalAirportCode: val.arrivalAirportCode,
              scheduleTimeOfDepature: val.scheduleTimeOfDepature,
              scheduleTimeOfArrival: val.scheduleTimeOfArrival,
            })
          );
          console.log(result);
          console.log(this.countries);
        });
    }
  }

  get_arrivalairports(depcode: any) {
    // console.log(depcode)
    
    var departSplitArr=depcode.split(" (");
    if(departSplitArr[1]!=null){
      // console.log(departSplitArr[1].substr(0,3));
      this.arival_airports = getarrivalairports(departSplitArr[1].substr(0,3));
      // console.log(this.arival_airports)
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
