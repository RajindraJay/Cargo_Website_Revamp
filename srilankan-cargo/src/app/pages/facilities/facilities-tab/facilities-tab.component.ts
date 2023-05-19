import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-facilities-tab',
  templateUrl: './facilities-tab.component.html',
  styleUrls: ['./facilities-tab.component.scss']
})
export class FacilitiesTabComponent implements OnInit {
  //facility contact details
  @Input() facilityContacts:any;

  

  constructor() { }

  ngOnInit(): void {
    
  }


  checkIsNumber(searchParameter:any){
    var regExp = /[a-zA-Z]/g;
    // const regex = /^[0-9]*$/;
    // return regex.test(searchParameter);
    console.log(typeof searchParameter)
    if(regExp.test(searchParameter)){
      return false;
    } else {
      console.log(searchParameter + "numbers only")
      return searchParameter;
    }


  }

}
