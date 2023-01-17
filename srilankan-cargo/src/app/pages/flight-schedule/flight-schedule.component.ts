import { DecimalPipe } from '@angular/common';
import { Component, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { NgbTypeahead } from '@ng-bootstrap/ng-bootstrap';
import { debounceTime, distinctUntilChanged, filter, map, merge, Observable, OperatorFunction, Subject } from 'rxjs';
import { Country } from './country';
import { CountryService } from './country.service';
import { NgbdSortableHeader, SortEvent } from './sortable.directive';

@Component({
  selector: 'app-flight-schedule',
  templateUrl: './flight-schedule.component.html',
  styleUrls: ['./flight-schedule.component.scss'],
  providers:[CountryService,DecimalPipe]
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


/*----Flight Schedule table-----*/
countries$: Observable<Country[]>;
	total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader) headers!: QueryList<NgbdSortableHeader>;

  constructor(public service: CountryService) { 
    this.countries$ = service.countries$;
		this.total$ = service.total$;
  }


  onSort({ column, direction }: SortEvent) {
		// resetting other headers
		this.headers.forEach((header) => {
			if (header.sortable !== column) {
				header.direction = '';
			}
		});

		this.service.sortColumn = column;
		this.service.sortDirection = direction;
	}

  ngOnInit(): void {

  }

}
