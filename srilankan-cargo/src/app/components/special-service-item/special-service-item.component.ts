import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-special-service-item',
  templateUrl: './special-service-item.component.html',
  styleUrls: ['./special-service-item.component.scss']
})
export class SpecialServiceItemComponent implements OnInit {
  @Input() special_service_data:any;

  constructor() { }

  ngOnInit(): void {
    console.log(this.special_service_data);
  }

}
