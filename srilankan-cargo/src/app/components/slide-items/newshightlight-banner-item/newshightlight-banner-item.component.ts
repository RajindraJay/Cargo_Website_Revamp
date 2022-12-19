import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-newshightlight-banner-item',
  templateUrl: './newshightlight-banner-item.component.html',
  styleUrls: ['./newshightlight-banner-item.component.scss']
})
export class NewshightlightBannerItemComponent implements OnInit {
  @Input() newsHighlightData:any

  constructor() { }

  ngOnInit(): void {
   console.log(this.newsHighlightData)
  }

}
