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
  officeBranches:any;
  officeLocations:any;
  countries:any;
  test:any

  countryCodeCtrl = new FormControl('');

  constructor() {
  }

  ngOnInit(): void {

    $.getScript('../assets/scripts/leafletMapConfig.js');
    this.countries=this.wolrdwideofficecountries;
    this.countryCodeCtrl.setValue("Australia")
    this.fillAddress('Australia');
  }

  onClickGetLocation(event: any) {
    // console.log(event.target.innerText);
    this.fillAddress(event.target.innerText);
    /**----Make the input field unfocus once clicked on it------ */
    this.txtcountry.nativeElement.blur();
  }

  onKeyUpTxtCountrySearch(event: any){
    this.countries=this.wolrdwideofficecountries.filter((x: { country_name:any; })=> x.country_name.toLocaleLowerCase().includes(event))
  }

  onClickTxtCountrySearch(){
    this.countries=this.wolrdwideofficecountries;
  }

    /*----Fill Address-----*/
  fillAddress(code:any){
    this.selectedItemCountry = trim(code) ;
    this.officeBranches=[];
    this.officeLocations=[];
    this.selectedItem=this.selectedItemCountry
   
    for (var i = 0; i < this.wolrdwideofficeofficeBranches.length; i++) {
      if (this.wolrdwideofficeofficeBranches[i].country_name == this.selectedItemCountry) { 
        this.officeBranches.push(this.wolrdwideofficeofficeBranches[i])
        this.officeLocations.push(this.wolrdwideofficeofficeBranches[i]['station_location'])        
      }
    }
    // console.log
  }
}
