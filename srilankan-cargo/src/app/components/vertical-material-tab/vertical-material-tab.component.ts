import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-vertical-material-tab',
  templateUrl: './vertical-material-tab.component.html',
  styleUrls: ['./vertical-material-tab.component.scss']
})
export class VerticalMaterialTabComponent implements OnInit {
  @Input() verticalTabData:any

  
  constructor() { }

  ngOnInit(): void {
  
  }

  onTabChange(event:any){
    console.log(event);

  }

}
