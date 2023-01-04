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
      banner_heading: 'SriLankan Cargo offline',
      banner_desc:
        'SriLankan Cargo, the cargo arm of SriLankan Airlines, the National Carrier Sri Lanka, is rapidly expanding its modern Airbus fleet and currently operates with 27 aircrafts, comprising 7 A330-300, 7 A330-200, 7 A320-321 and 6 A320-321 Neo aircrafts.SriLankan Cargo, the ‘Hub in the Ocean” provides convenient connections to its global route network of 111 destinations in 48 countries in Europe, the Middle East, South Asia, Southeast Asia, the Far East, North America and Australia and is a vital link in the supply chain of leading brand named product manufacturers who depend on speedy and reliable delivery in a world of ‘just in time’ manufacturing. ',
      banner_image: '/assets/images/our-story/our-story.jpg',
    },
  ];

  /*------our story content-------*/
  ourStoryContent = [
    {
      story_content: '<p>Offline Our scheduled service makes us one of the major air cargo operators into the region and the most efficient gateway to the large South Indian market. Our ‘Shipped as Booked’ policy, guarantees reliability and value for money. Promoting sales for all categories of cargo including dangerous goods, perishables, courier, valuables and livestock, using our ‘people brand’ – the natural warmth and hospitality of Sri Lankan’s, differentiates our product. Our sales teams are committed to providing customers with top of the range customer service.</p><p>Since the inception of the Airline in 1979, SriLankan Cargo continuously supports the country’s fast growing export industry. SriLankan Cargo has introduced a unique service taking the Airline to its customers in the Southern, Eastern, Northern and Central Provinces of Sri Lanka by commissioning Cargo Authorised Agents Offices in these regions. We also offers a convenient one stop service to any worldwide destination enabling customers to hand over their personal goods, sample and gift items up to 100 kgs, completing all cargo related formalities, including Customs, at the Bag It Office in Colombo. This service is available regardless of which airline they travel and to non-travellers as well. There is even an Airport to Door Delivery Service from Colombo to any destination in the United Kingdom.</p><p><br data-mce-bogus="1"></p><p>Our new fully equipped Cargo Terminal located at Bandaranaike International Airport Katunayake is the sole handling agent for all airlines operating into Sri Lanka and moves over 200,000 metric tonnes of cargo annually offering the most sophisticated storage and efficient handling. We provide customers with the fastest service in delivery and collection and have set up express channels for urgent and courier consignments. Our advanced automated cargo tracking system, SkyChain efficient handling operations and tracks each shipment from the point of reservation through to the final delivery.</p><p><br data-mce-bogus="1"></p><p>We thank you for visiting our website, www.srilankancargo.com and invite you to visit us again. Please also feel free to contact us if you have any ideas and suggestions that would help us to improve our service and serve you better in the future.</p>'
    }
  ]

  /*---our vision-------*/

  ourVision = [
    {
      id: "1",
      vision_title: "our vision offline",
      vision_content: 'To be the most preferred airline in Asia',
      vision_ImgURL: '/assets/images/our-story/our-vision.jpg'
    }
  ]

  /*-----our mission----*/
  ourMission = [
    {
      id: "1",
      mission_title: "our mission offline",
      mission_content: 'We are in the air transportation business. We provide our customers with a reliable and pleasant travel experience. We provide our business partners with a variety of innovative, professional and mutually profitable services. We meet Shareholder expectations of profitably marketing Sri Lanka and contributing towards the well-being of Society. We are a competent, proactive and diligent team. Our contribution is recognized and rewarded.',
      mission_ImgURL: '/assets/images/our-story/our-mission.jpg'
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
      console.log(this.ourStoryBannerData);
    });
  }
}
