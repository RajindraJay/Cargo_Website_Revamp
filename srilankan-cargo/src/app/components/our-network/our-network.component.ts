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

  selectedLocationName: any;

  constructor() {}

  ngOnInit(): void {
  }

  /*----onclick get value------*/
  selectedItem = 'Sri Lanka';
  selectedItemCountry = '';
  officeBranches:any;
  officeLocations:any;
  officeCountry='';

  onClickGetLocation(event: any) {
    this.selectedItemCountry = event.target.childNodes[1].innerText;
    this.selectedItem=event.target.innerText;
    this.officeBranches=[];
    this.officeLocations=[];
    for (var i = 0; i < this.wolrdwideofficeofficeBranches.length; i++) {
      if (this.wolrdwideofficeofficeBranches[i].country_code == this.selectedItemCountry) {
        this.officeBranches.push(this.wolrdwideofficeofficeBranches[i])
        this.officeLocations.push(this.wolrdwideofficeofficeBranches[i]['station_location'])
      }
    }
  }
}
