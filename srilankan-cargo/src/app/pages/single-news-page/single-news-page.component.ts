import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContentServices } from 'src/content.service';
declare let $: any;

@Component({
  selector: 'app-single-news-page',
  templateUrl: './single-news-page.component.html',
  styleUrls: ['./single-news-page.component.scss']
})
export class SingleNewsPageComponent implements OnInit {

  newsItem={
    id:"1",
    image_url:"assets/images/news-highlights/news-4.jpg",
    news_date:"12/02/2023",
    news_header:"SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product",
    news_content:'<p style="text-align: justify; ">SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most. This product offers our customers with advantages such as late bookings, late acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales office for further information.&nbsp; &nbsp;&nbsp;</p><p style="text-align: justify; ">SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most. This product offers our customers with advantages such as late bookings, late acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales office for further information.</p>',
    news_pin:"on",
    news_uploader:"Theruni Alles"
  }

  constructor(private route: ActivatedRoute,private contentServices: ContentServices) { }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM054'],
    LanguageCode: 'CLG001',
  };
  allNewsItems: any;
  ngOnInit(): void {
   var newsId=window.location.href.split("newsId=")[1]
   console.log(newsId)
   $.getScript('../assets/scripts/commonScript.js');
   this.newsItem = this.contentServices.getMessage();
  //  this.contentServices.getAllComponents(this.data).subscribe((result) => {
  //   this.allNewsItems = JSON.parse(result[0].subComponent);
  //   for(var news of this.allNewsItems){
  //     if(news.SequenceNo == newsId){
  //        this.newsItem = news;
  //     }
  //   }
  // });
  }

}
