import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-our-network',
  templateUrl: './our-network.component.html',
  styleUrls: ['./our-network.component.scss'],
})
export class OurNetworkComponent implements OnInit {
  @Input() wolrdwideofficecountries: any;
  @Input() wolrdwideofficeofficeBranches: any;
  @Input() ourNetworkImage: any;
  @Input() worldWideOffices: any;

  selectedItem = 'Sri Lanka';
  selectedItemCountry = '';
  officeBranches:any;
  officeLocations:any;

  constructor() {}

  ngOnInit(): void {

    this.fillAddress('1064','Australia');

  }



  onClickGetLocation(event: any) {
    this.fillAddress(event.target.childNodes[1].innerText,event.target.innerText);
  }

    /*----Fill Address-----*/
  fillAddress(code:any,name:any){
    this.selectedItemCountry = code;
    this.selectedItem=name;
    this.officeBranches=[];
    this.officeLocations=[];
    console.log(this.wolrdwideofficeofficeBranches);
    for (var i = 0; i < this.wolrdwideofficeofficeBranches.length; i++) {

      if (this.wolrdwideofficeofficeBranches[i].country_code == this.selectedItemCountry) {
        this.officeBranches.push(this.wolrdwideofficeofficeBranches[i])
        this.officeLocations.push(this.wolrdwideofficeofficeBranches[i]['station_location'])
      }
    }
  }
}
