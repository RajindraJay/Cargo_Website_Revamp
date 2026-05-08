import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { ContentServices } from 'src/content.service';
declare let $: any;
@Component({
  selector: 'app-news-highlights',
  templateUrl: './news-highlights.component.html',
  styleUrls: ['./news-highlights.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class NewsHighlightsComponent implements OnInit {
  storeOne="play-store"
  storeTwo="app-store"
  /*-----Main Banner-----------*/
  newsHighlightBanner = [
    {
      id: '1',
      banner_heading: 'News Highlights',
      banner_desc: '',
      banner_image: 'assets/images/news-highlights/newsbanner.jpg',
    },
  ];

  /*----recent news highlight data----*/
  recentNewsData = [
    {
      id: '1',
      image_url: 'assets/images/news-highlights/news-1.jpg',
      news_date: '10/05/2023',
      news_header:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product',
      news_content:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most. This product offers our customers with advantages such as late bookings, late acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales office for further information.',
      news_pin: 'on',
      news_uploader: 'Theruni Alles',
      SequenceNo: '1',
    },
    {
      id: '2',
      image_url: 'assets/images/news-highlights/news-2.jpg',
      news_date: '12/03/2023',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_content:
        "As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin: 'off',
      news_uploader: 'Theruni Alles',
      SequenceNo: '2',
    },
    {
      id: '2',
      image_url: 'assets/images/news-highlights/news-2.jpg',
      news_date: '12/03/2023',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_content:
        "As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin: 'off',
      news_uploader: 'Theruni Alles',
      SequenceNo: '3',
    },
    {
      id: '2',
      image_url: 'assets/images/news-highlights/news-2.jpg',
      news_date: '12/02/2023',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_content:
        "As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin: 'off',
      news_uploader: 'Theruni Alles',
      SequenceNo: '4',
    },
    {
      id: '2',
      image_url: 'assets/images/news-highlights/news-2.jpg',
      news_date: '12/02/2023',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_content:
        "As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin: 'off',
      news_uploader: 'Theruni Alles',
      SequenceNo: '5',
    },
    {
      id: '2',
      image_url: 'assets/images/news-highlights/news-2.jpg',
      news_date: '12/02/2023',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_content:
        "As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin: 'off',
      news_uploader: 'Theruni Alles',
      SequenceNo: '6',
    },
  ];

  /*-------recent news pagination config----------- */
  lowValue: number = 0;
  highValue: number = 4;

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
  allNewsData = [
    {
      id: '1',
      image_url: 'assets/images/news-highlights/news-1.jpg',
      news_date: '2023-03-10',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_uploader: 'News Heading',
      news_content:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most. This product offers our customers with advantages such as late bookings, late acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales office for further information.',
      news_pin: 'on',
      SequenceNo: '1',
    },
    {
      id: '2',
      image_url: 'assets/images/news-highlights/news-2.jpg',
      news_date: '2023-03-12',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_uploader: 'News Heading',
      news_content:
        "As an Airline SriLankan is continuously seeking ways to innovate and stay on par with industry trends with the objective of offering a superior service to its customers. Marking yet another initiative taken to enhance customer convinience, SriLankan cargo launched a new mobile app to eneble the accessing of real time information on customers' smart phones and tabs where ever they may be in the world.",
      news_pin: 'off',
      SequenceNo: '2',
    },
    {
      id: '3',
      image_url: 'assets/images/news-highlights/news-3.jpg',
      news_date: '2023-03-20',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_uploader: 'News Heading',
      news_content:
        'SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ',
      news_pin: 'off',
      SequenceNo: '3',
    },
    {
      id: '1',
      image_url: 'assets/images/news-highlights/news-1.jpg',
      news_date: '2023-02-28',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_uploader: 'News Heading',
      news_content:
        '5SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ',
      news_pin: 'off',
      SequenceNo: '4',
    },
    {
      id: '2',
      image_url: 'assets/images/news-highlights/news-2.jpg',
      news_date: '2023-01-31',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_uploader: 'News Heading',
      news_content:
        '6SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ',
      news_pin: 'off',
      SequenceNo: '5',
    },
    {
      id: '3',
      image_url: 'assets/images/news-highlights/news-3.jpg',
      news_date: '2023-01-31',
      news_header: 'SriLankan Cargo launch a new mobile application',
      news_uploader: 'News Heading',
      news_content:
        '7SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf]  SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and of0gugupi[erutrm gidfgodfhg9uf f gdf] ',
      news_pin: 'off',
      SequenceNo: '6',
    },
  ];

  /*---all news pagination config---*/
  allNews_lowValue: number = 0;
  allNews_highValue: number = 7;

  allNews_hidePageSize = false;
  allNews_showPageSizeOptions = true;
  allNews_showFirstLastButtons = true;
  allNews_disabled = false;

  // newRecentNewsData = [
  //   {
  //     id:"1",
  //     image_url:"assets/images/news-highlights/news-1.jpg",
  //     news_date:"12/02/2023",
  //     news_header:"SriLankan Cargo launch a new mobile application",
  //     news_uploader:"Hasantha",
  //     news_content:"SriLankan Airlines is proud to introduce ULX, Our airport to airport premium product, when speed and service matter the most. This product offers our customers with advantages such as late bookings, late acceptance, priority loading and guaranteed uplift basis. Contact SriLankan Cargo Sales office for further information.",
  //     news_pin:"on",
  //     SequenceNo:""
  //   }]
  newRecentNewsData: any;
  getTopNews() {
    for (var news of this.recentNewsData) {
      if (news.news_pin == 'on') {
        this.newRecentNewsData = news;
      }
    }
  }

  /*----change the paginations in the pagination---*/

  public getPaginatorDataAllNews(event: PageEvent): PageEvent {
    this.allNews_lowValue = event.pageIndex * event.pageSize;
    this.allNews_highValue = this.allNews_lowValue + event.pageSize;
    return event;
  }

  constructor(
    private contentServices: ContentServices,
    private router: Router
  ) {}
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP007',
    CompoentList: ['COM054', 'COM055'],
    LanguageCode: 'CLG001',
  };

  Isvisible: boolean = true;
  /**---------------Redirect detailed news page-------- */
  moreNewsDetails(newsId: any) {
    console.log(newsId);
    this.router.navigate(['/about-us/news-highlights/news-details'], {
      queryParams: { newsId: newsId },
    });
    this.contentServices.setMessage(newsId);
  }
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.recentNewsData = JSON.parse(result[0].subComponent);
      this.allNewsData = JSON.parse(result[1].subComponent);
      this.getTopNews();
       this.allNewsData.sort((a, b) => +b.SequenceNo - +a.SequenceNo);
       this.recentNewsData.sort((a, b) => +b.SequenceNo - +a.SequenceNo);

      const currentDate = new Date();
      var startDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        currentDate.getDate()
      );
      var endDate = new Date();
      // this.recentNewsData = $.grep(this.recentNewsData, function(a:any){
      //   var aDate = new Date(a.news_date);
      //   return aDate >= startDate && aDate <= endDate;
      //});
      if (this.recentNewsData.length == 0) {
        this.Isvisible = false;
      } else {
        this.Isvisible = true;
      }
      
    });
    this.getTopNews();
    const currentDate = new Date();
    var startDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 1,
      currentDate.getDate()
    );
    var endDate = new Date();
    this.recentNewsData = $.grep(this.recentNewsData, function (a: any) {
      var aDate = new Date(a.news_date);
      return aDate >= startDate && aDate <= endDate;
    });
    if (this.recentNewsData.length == 0) {
      this.Isvisible = false;
    } else {
      this.Isvisible = true;
    }

    this.getTopNews();
    $.getScript('assets/scripts/commonScript.js');
  }

  /**-----redirect to mobile app download stores accordingly ------- */
  private appleStoreUrl = 'https://apps.apple.com/us/app/your-app/id1438482460';
  private googlePlayStoreUrl =
    'https://play.google.com/store/apps/details?id=com.srilankan.CARGO&hl=en&gl=US';

  private isAppleDevice(): boolean {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
  }

  private isAndroidDevice(): boolean {
    return /Android/.test(navigator.userAgent);
  }

  redirectToStore(storeName:any): void {
    const storeUrl = this.isAppleDevice()? this.appleStoreUrl: this.isAndroidDevice()? this.googlePlayStoreUrl: '';
    console.log(storeUrl);
    if (storeUrl) {
      if(this.isAppleDevice() && (storeName=="app-store")){
        window.location.href = storeUrl;
      }else if(this.isAndroidDevice() && (storeName=="play-store")){
        window.location.href = storeUrl;
      }else if(this.isAndroidDevice() && (storeName=="app-store")){
        window.open('https://apps.apple.com/us/app/your-app/id1438482460','_blank');
      }else if(this.isAndroidDevice() && (storeName=="app-store")){
        window.open('https://play.google.com/store/apps/details?id=com.srilankan.CARGO&hl=en&gl=US','_blank');
      }else if(this.isAppleDevice() && (storeName=="play-store")){
        window.open('https://play.google.com/store/apps/details?id=com.srilankan.CARGO&hl=en&gl=US','_blank');
      }
    } else {
      // this.router.navigate(['/about-us/news-highlights'], {
      //   fragment: 'appbanner',
      // });
      if(storeName=="play-store"){
        window.open('https://play.google.com/store/apps/details?id=com.srilankan.CARGO&hl=en&gl=US','_blank');
      }else if(storeName=="app-store"){
        window.open('https://apps.apple.com/us/app/your-app/id1438482460','_blank');
      }
    }
  }
}
