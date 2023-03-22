import { Component, OnInit } from '@angular/core';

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
    news_uploader:"SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product",
    news_content:'<p style="text-align: justify; ">SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when</p><p style="text-align: justify; ">speed and service matter the most. This product offers our customers with advantages such as late</p><p style="text-align: justify; ">bookings, late acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales</p><p style="text-align: justify; ">office for further information.</p><p style="text-align: justify; ">&nbsp; &nbsp;&nbsp;</p><p style="text-align: justify; ">SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and</p><p style="text-align: justify; ">service matter the most. This product offers our customers with advantages such as late bookings, late</p><p style="text-align: justify; ">acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales office for</p><p style="text-align: justify; ">further information.</p>',
    news_pin:"on"
  }

  constructor() { }

  ngOnInit(): void {
  }

}
