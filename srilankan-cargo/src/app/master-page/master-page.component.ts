import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-master-page',
  templateUrl: './master-page.component.html',
  styleUrls: ['./master-page.component.scss']
})
export class MasterPageComponent implements OnInit {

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
          news_content: "News 01"
        },
        {
          ComponentCode: "COM008",
          SequenceNo: 3,
          news_content: "News 01"
        }
      ];
  data :any = {
    PageCode : "PA002",
    InnerPageCode : "IP006",
    CompoentList : ["COM008"],
    LanguageCode : "CLG001",
  }
  newsHeadlineList: any;
  constructor(private contentService:ContentServices) { }

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe(
      result=>{
        this.latestNewsItems = JSON.parse(result[0].subComponent);
      }
    );
  }

}
