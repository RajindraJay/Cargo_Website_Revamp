import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-facilities-tab',
  templateUrl: './facilities-tab.component.html',
  styleUrls: ['./facilities-tab.component.scss']
})
export class FacilitiesTabComponent implements OnInit {
  //facility contact details
  @Input() facilityContacts: any;



  constructor() { }

  ngOnInit(): void {

  }


  /*-----filter texts and numbers-----------*/
  checkIsNumber(searchParameter: any) {
    var regExp = /[a-zA-Z]/g;

    if (regExp.test(searchParameter)) {
      return false;
    } else {

      return searchParameter;
    }


  }

}
