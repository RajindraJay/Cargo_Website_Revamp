import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-master-page',
  templateUrl: './master-page.component.html',
  styleUrls: ['./master-page.component.scss']
})
export class MasterPageComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

   /*------Latest News Data-------*/
   latestNewsItems=[
    {
      news_id:1,
      news_content:"News 1 Content"
    },
    {
      news_id:2,
      news_content:"News 2 Content"
    },
    {
      news_id:3,
      news_content:"News 3 Content"
    }
  ];
}
