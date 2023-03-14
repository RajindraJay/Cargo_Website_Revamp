import { Component,Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-handling-reliability-table',
  templateUrl: './handling-reliability-table.component.html',
  styleUrls: ['./handling-reliability-table.component.scss']
})
export class HandlingReliabilityTableComponent implements OnInit {
  @Input() handlingData:any
  constructor() { }

  ngOnInit(): void {
  }

}
