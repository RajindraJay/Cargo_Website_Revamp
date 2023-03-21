import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';
declare let $:any

// declare function test():any;
@Component({
  selector: 'app-master-page',
  templateUrl: './master-page.component.html',
  styleUrls: ['./master-page.component.scss']
})

export class MasterPageComponent implements OnInit {
  // city=[];
    // /*------Latest News Default git Data-------*/
  latestNewsItems=[
        {
          ComponentCode: "COM008",
          SequenceNo: 1,
          news_content: "News 01"
        },
        {
          ComponentCode: "COM008",
          SequenceNo: 2,
          news_content: "News 02"
        },
        {
          ComponentCode: "COM008",
          SequenceNo: 3,
          news_content: "News 03"
        }
      ];

  data :any = {
    PageCode : "PA002",
    InnerPageCode : "IP006",
    CompoentList : ["COM008"],
    LanguageCode : "CLG001",
  }
  newsHeadlineList: any;
  constructor(private contentService:ContentServices) {
    // this.city=test();
    // console.log(this.city);
   }

  ngOnInit(): void {
    // console.log(this.city);

    this.contentService.getAllComponents(this.data).subscribe(
      result=>{
        this.latestNewsItems = JSON.parse(result[0].subComponent);
      },
      (error)=>{
        console.log("connection failed");
        // var bar = new $.peekABar({
        //   html: 'Web Site Currently Offline',
        //   position: 'bottom',
        // });
        // bar.show();

      }
    );
  }

}


