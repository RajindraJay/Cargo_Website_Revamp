import { Component, OnInit } from '@angular/core';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-our-story',
  templateUrl: './our-story.component.html',
  styleUrls: ['./our-story.component.scss'],
})
export class OurStoryComponent implements OnInit {
  /*-----Main Banner-----------*/
  ourStoryBannerData = [
    {
      id: '1',
      banner_heading: 'SriLankan Cargo',
      banner_desc:
        'Since 1979, SriLankan Cargo has continuously provided connectivity across the world through its ever-evolving fleet of modern aircraft and global network ',
      banner_image: 'assets/images/our-story/our-story.jpg',
    },
  ];

  /*------our story content-------*/
  ourStoryContent = [
    {
      story_content:""
    }
  ]

  /*---our vision-------*/

  ourVision = [
    {
      id: "1",
      vision_title: "our vision offline",
      vision_content: 'To be the most preferred airline in Asia',
      vision_ImgURL: 'assets/images/our-story/our-vision.jpg'
    }
  ]

  /*-----our mission----*/
  ourMission = [
    {
      id: "1",
      mission_title: "our mission offline",
      mission_content: 'We are in the air transportation business. We provide our customers with a reliable and pleasant travel experience. We provide our business partners with a variety of innovative, professional and mutually profitable services. We meet Shareholder expectations of profitably marketing Sri Lanka and contributing towards the well-being of Society. We are a competent, proactive and diligent team. Our contribution is recognized and rewarded.',
      mission_ImgURL: 'assets/images/our-story/our-mission.jpg'
    }
  ]

  /*------API Page Data----*/
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP014',
    CompoentList: ['COM036', 'COM037', 'COM038', 'COM039'],
    LanguageCode: 'CLG001',
  };

  constructor(config: NgbModalConfig,
    private modalService: NgbModal,
    private contentService: ContentServices) {
    config.backdrop = 'static';
    config.keyboard = false;
  }

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.ourStoryBannerData = JSON.parse(result[0].subComponent);
      this.ourStoryContent = JSON.parse(result[1].subComponent);
      this.ourVision = JSON.parse(result[2].subComponent);
      this.ourMission = JSON.parse(result[3].subComponent);
    });
  }
}
