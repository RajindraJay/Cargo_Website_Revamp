import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-ulds-tab',
  templateUrl: './ulds-tab.component.html',
  styleUrls: ['./ulds-tab.component.scss']
})
export class UldsTabComponent implements OnInit {
  @Input()uldsIncomingData:any

  constructor() { }

  ngOnInit(): void {
  }

}
