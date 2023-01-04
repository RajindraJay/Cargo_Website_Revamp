import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-our-network-item',
  templateUrl: './our-network-item.component.html',
  styleUrls: ['./our-network-item.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OurNetworkItemComponent implements OnInit {
  @Input() sliderImages:any

  constructor() { }

  ngOnInit(): void {
    console.log(this.sliderImages)
  }

}
