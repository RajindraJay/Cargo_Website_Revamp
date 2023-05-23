import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { trim } from 'jquery';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

interface CountryCodes {
  name: string;
  dial_code: string;
  code: string;
}



@Component({
  selector: 'app-our-network',
  templateUrl: './our-network.component.html',
  styleUrls: ['./our-network.component.scss'],
})
export class OurNetworkComponent implements OnInit {
  @ViewChild('txtcountry', { static: false }) txtcountry!: ElementRef<HTMLInputElement>;
  @Input() wolrdwideofficecountries: any;
  @Input() wolrdwideofficeofficeBranches: any;
  @Input() ourNetworkImage: any;
  @Input() worldWideOffices: any;

  selectedItem = 'Australia';
  selectedItemCountry = '';
  officeBranches: any;
  officeLocations: any;
  countries: any;
  test: any

  countryCodeCtrl = new FormControl('');

  constructor() {
  }


  /**-------------Testing Code------- */
  features = [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [79.8800584, 7.1748961]
      },
      "properties": {
        "name": "Brisbane",
        "telephone": "00 617 3860 6700",
        "email": "donna@gsacargo.com.au",
        "fax": "00 617 3860 6755",
        "address": "SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia"
      }
    },
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [79.8632075, 7.197639]
      },
      "properties": {
        "name": "Brisbane",
        "telephone": "12345",
        "email": "donna@gsacargo.com.au",
        "fax": "00 617 3860 6755",
        "address": "SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia"
      }
    }
  ];

  ngOnInit(): void {


    /**-----Loading leaflet map------------- */


    /**-----Assign Full array coming from home component------- */
    this.countries = this.wolrdwideofficecountries;

    /**-------Change the input field into Australia-------- */
    this.countryCodeCtrl.setValue("Australia")
    /**-------Send Australia as the onload parameter to the fillAddress function----- */
    this.fillAddress('Australia');

  }

  onClickGetLocation(event: any) {
    this.txtcountry.nativeElement.blur();
    this.fillAddress(this.txtcountry.nativeElement.value);
    /**----Make the input field unfocus once clicked on it------ */

  }

  onKeyUpTxtCountrySearch(event: any) {
    this.countries = this.wolrdwideofficecountries.filter((x: { country_name: any; }) => x.country_name.toLocaleLowerCase().includes(event));

  }

  onClickTxtCountrySearch() {
    this.countries = this.wolrdwideofficecountries;

  }

  /*----Fill Address-----*/
  fillAddress(code: any) {

    this.selectedItemCountry = trim(code);
    this.officeBranches = [];
    this.officeLocations = [];
    this.selectedItem = this.selectedItemCountry;
    for (var i = 0; i < this.wolrdwideofficeofficeBranches.length; i++) {
      if (this.wolrdwideofficeofficeBranches[i].country == this.selectedItemCountry) {
        this.officeBranches.push(this.wolrdwideofficeofficeBranches[i])
        this.officeLocations.push(this.wolrdwideofficeofficeBranches[i]['station_location'])
      }
    }


    const features = this.officeBranches[0].locations.map((location: { city_longitude: string; city_latitude: string; station_title: string; station_telephone: string; station_email: string; station_fax: string; station_address: string; }) => {
      return {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: [parseFloat(location.city_longitude), parseFloat(location.city_latitude)]
        },
        properties: {
          name: location.station_title.trim(),
          telephone: location.station_telephone.trim(),
          email: location.station_email.trim(),
          fax: location.station_fax.trim(),
          address: location.station_address.trim()
        }
      };
    });
   
// console.log(JSON.stringify(this.officeBranches[0].country_latitude));
// console.log(JSON.stringify(this.officeBranches[0].country_longitude));
// console.log(JSON.stringify(this.officeBranches[0].zoomLevel));
localStorage.setItem('worldWideLatitude', JSON.stringify(this.officeBranches[0].country_latitude));
localStorage.setItem('worldWideLongitude', JSON.stringify(this.officeBranches[0].country_longitude));
localStorage.setItem('worldWideZoomlevel', JSON.stringify(this.officeBranches[0].zoomLevel));
    localStorage.setItem('mapFeature', JSON.stringify(features));
    $.getScript('../assets/scripts/leafletMapConfig.js');
    // console.log
  }
}
