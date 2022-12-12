import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-latest-newsbar',
  templateUrl: './latest-newsbar.component.html',
  styleUrls: ['./latest-newsbar.component.scss']
})
export class LatestNewsbarComponent implements OnInit {

  @Input() data: any;

  constructor() { }

  ngOnInit() {
  //  this.newsHeadlineList= this.appendNewsData();
  // console.log(this.data);

  }



}
