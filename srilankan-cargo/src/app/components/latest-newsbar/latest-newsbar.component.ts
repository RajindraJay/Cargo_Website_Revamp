import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-latest-newsbar',
  templateUrl: './latest-newsbar.component.html',
  styleUrls: ['./latest-newsbar.component.scss']
})
export class LatestNewsbarComponent implements OnInit {
  
  @Input() data: any
  newsHeadlineList : string = '';

  constructor() { }

  ngOnInit(): void {
   this.newsHeadlineList= this.appendNewsData();
  
  }

  appendNewsData():string{
    let newsGap='&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'
    for(let i in this.data){
      this.newsHeadlineList+=this.data[i]["news_content"]+newsGap;
    }
    return this.newsHeadlineList;
  }


}
