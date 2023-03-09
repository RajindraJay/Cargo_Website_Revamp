import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {PageEvent} from '@angular/material/paginator';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-news-highlights',
  templateUrl: './news-highlights.component.html',
  styleUrls: ['./news-highlights.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class NewsHighlightsComponent implements OnInit {

  /*----recent news highlight data----*/
  recentNewsData=[
    {
      id:"1",
      image_url:"assets/images/news-highlights/news-1.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi1",
      news_content:"1SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
      news_pin:"off"
    },
    {
      id:"2",
      image_url:"assets/images/news-highlights/news-2.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi2",
      news_content:"2SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
      news_pin:"on"
    },
    {
      id:"3",
      image_url:"assets/images/news-highlights/news-3.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi3",
      news_content:"3SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
      news_pin:"off"
    },
    {
      id:"1",
      image_url:"assets/images/news-highlights/news-1.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi5",
      news_content:"5SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
      news_pin:"off"
    },
    {
      id:"2",
      image_url:"assets/images/news-highlights/news-2.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi6",
      news_content:"6SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
      news_pin:"off"
    },
    {
      id:"3",
      image_url:"assets/images/news-highlights/news-3.jpg",
      news_date:"12/02/2023",
      news_uploader:"Morbi7",
      news_content:"7SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
      news_pin:"off"
    },
  ];


  /*-------recent news pagination config----------- */
  lowValue: number = 0;
  highValue: number =4;

  hidePageSize = false;
  showPageSizeOptions = true;
  showFirstLastButtons = true;
  disabled = false;

  /*----change the paginations in the pagination---*/

 public getPaginatorData(event: PageEvent): PageEvent {
  this.lowValue = event.pageIndex * event.pageSize;
  this.highValue = this.lowValue + event.pageSize;
  return event;
}


/*----all our news section----*/
allNewsData=[
  {
    id:"1",
    image_url:"assets/images/news-highlights/news-1.jpg",
    news_date:"12/02/2023",
    news_uploader:"Morbi1",
    news_content:"1SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
    news_pin:"off"
  },
  {
    id:"2",
    image_url:"assets/images/news-highlights/news-2.jpg",
    news_date:"12/02/2023",
    news_uploader:"Morbi2",
    news_content:"2SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
    news_pin:"off"
  },
  {
    id:"3",
    image_url:"assets/images/news-highlights/news-3.jpg",
    news_date:"12/02/2023",
    news_uploader:"Morbi3",
    news_content:"3SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
    news_pin:"off"
  },
  {
    id:"1",
    image_url:"assets/images/news-highlights/news-1.jpg",
    news_date:"12/02/2023",
    news_uploader:"Morbi5",
    news_content:"5SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
    news_pin:"off"
  },
  {
    id:"2",
    image_url:"assets/images/news-highlights/news-2.jpg",
    news_date:"12/02/2023",
    news_uploader:"Morbi6",
    news_content:"6SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
    news_pin:"off"
  },
  {
    id:"3",
    image_url:"assets/images/news-highlights/news-3.jpg",
    news_date:"12/02/2023",
    news_uploader:"Morbi7",
    news_content:"7SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ",
    news_pin:"off"
  },
]

/*---all news pagination config---*/
allNews_lowValue: number = 0;
allNews_highValue: number =7;

allNews_hidePageSize = false;
allNews_showPageSizeOptions = true;
allNews_showFirstLastButtons = true;
allNews_disabled = false;

newRecentNewsData: any;

getTopNews(){
  for(var news of this.recentNewsData){
    if(news.news_pin == 'on'){
      this.newRecentNewsData = news
    }

  }
}

  /*----change the paginations in the pagination---*/

  public getPaginatorDataAllNews(event: PageEvent): PageEvent {
    this.allNews_lowValue = event.pageIndex * event.pageSize;
    this.allNews_highValue = this.allNews_lowValue + event.pageSize;
    return event;
  }
  constructor(private contentServices: ContentServices) { }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM054','COM055'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.recentNewsData = JSON.parse(result[0].subComponent);
      this.allNewsData = JSON.parse(result[1].subComponent);
    });
    this.getTopNews();
  }

}
