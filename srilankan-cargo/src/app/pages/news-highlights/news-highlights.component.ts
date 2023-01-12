import { Component, OnInit } from '@angular/core';
import {PageEvent} from '@angular/material/paginator';

@Component({
  selector: 'app-news-highlights',
  templateUrl: './news-highlights.component.html',
  styleUrls: ['./news-highlights.component.scss']
})
export class NewsHighlightsComponent implements OnInit {
 
  /*----recent news highlight data----*/
  conten='SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most.'
  cont_2='SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] '
  recentNewsData=[
    {
      id:"1",
      image_url:"assets/images/news-highlights/news-1.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi",
      news_content:"<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet quam laoreet, pharetra mauris pellentesque,&nbsp;</p><p>aliquam justo. Cras rutrum eros vitae massa mollis scelerisque.</p><p>Morbi in magna a tellus fermentum elementum.&nbsp;</p><p>In id molestie nulla. Integer eleifend varius lectus,</p>",
      news_pin:"off"
    },
    {
      id:"2",
      image_url:"assets/images/news-highlights/news-2.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi",
      news_content:"<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet quam laoreet, pharetra mauris pellentesque,&nbsp;</p><p>aliquam justo. Cras rutrum eros vitae massa mollis scelerisque.</p><p>Morbi in magna a tellus fermentum elementum.&nbsp;</p><p>In id molestie nulla. Integer eleifend varius lectus,</p>",
      news_pin:"off"
    },
    {
      id:"3",
      image_url:"assets/images/news-highlights/news-3.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi",
      news_content:"<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet quam laoreet, pharetra mauris pellentesque,&nbsp;</p><p>aliquam justo. Cras rutrum eros vitae massa mollis scelerisque.</p><p>Morbi in magna a tellus fermentum elementum.&nbsp;</p><p>In id molestie nulla. Integer eleifend varius lectus,</p>",
      news_pin:"off"
    },
    {
      id:"4",
      image_url:"assets/images/news-highlights/news-4.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi",
      news_content:"<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet quam laoreet, pharetra mauris pellentesque,&nbsp;</p><p>aliquam justo. Cras rutrum eros vitae massa mollis scelerisque.</p><p>Morbi in magna a tellus fermentum elementum.&nbsp;</p><p>In id molestie nulla. Integer eleifend varius lectus,</p>",
      news_pin:"on"
    },
  ];

  /*-------pagination config----------- */
  lowValue: number = 0;
  highValue: number =2;

  hidePageSize = false;
  showPageSizeOptions = true;
  showFirstLastButtons = true;
  disabled = false;

 public getPaginatorData(event: PageEvent): PageEvent {
  this.lowValue = event.pageIndex * event.pageSize;
  this.highValue = this.lowValue + event.pageSize;
  return event;
}

  constructor() { }

  ngOnInit(): void {
  }

}
