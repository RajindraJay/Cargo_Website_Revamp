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
      banner_image: 'assets/images/our-story/our-story-new.jpg',
    },
  ];

  /*------our story content-------*/
  ourStoryContent = [
    {
      story_content:"<p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">SriLankan Cargo, the cargo arm of SriLankan\n" +
        "Airlines, the National Carrier Sri Lanka, is rapidly expanding its modern\n" +
        "Airbus fleet and currently operates with 23 aircraft, comprising 7 A330-300, 5\n" +
        "A330-200, 5 A320 and 6 A320-321 Neo aircraft.<o:p></o:p></span></p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">SriLankan Cargo, the 'Hub in the Ocean'\n" +
        "provides convenient connections to its global network of 34 destinations in 21\n" +
        "countries in Europe, the Middle East, South Asia, Southeast Asia, the Far East and\n" +
        "Australia and is a vital link in the supply chain of leading brand named\n" +
        "product manufacturers who depend on speedy and reliable delivery in a world of\n" +
        "‘just in time’ manufacturing.<o:p></o:p></span></p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">Our scheduled service makes us one of the\n" +
        "major air cargo operators into the region and the most efficient gateway to the\n" +
        "large South Indian market. Our ‘Shipped as Booked’ policy, guarantees\n" +
        "reliability and value for money.<o:p></o:p></span></p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">Promoting sales for all categories of cargo\n" +
        "including dangerous goods, perishables, courier, valuables and livestock, using\n" +
        "our ‘people brand’ – the natural warmth and hospitality of Sri Lankan’s,\n" +
        "differentiates our product. Our sales teams are committed to providing\n" +
        "customers with top of the range customer service.<o:p></o:p></span></p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">Since the inception of the Airline in 1979,\n" +
        "SriLankan Cargo continuously supports the country’s fast growing export\n" +
        "industry.<o:p></o:p></span></p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">We also offer a convenient one stop service\n" +
        "to any worldwide destination enabling customers to hand over their personal\n" +
        "goods, sample and gift items up to 100 kg, completing all cargo related\n" +
        "formalities, including Customs, at the&nbsp;</span><u><span style=\"font-size:\n" +
        "9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n" +
        "color:#3366FF\"><a href=\"https://stg.srilankancargo.com/products/special-services\"><span style=\"color:#3366FF\">Bag It</span></a></span></u><span style=\"font-size:9.5pt;\n" +
        "font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n" +
        "color:#666666\">&nbsp;Office in Colombo. This service is available regardless of\n" +
        "which airline they travel and to non-travellers as well. <o:p></o:p></span></p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">Our new fully equipped Cargo Terminal located\n" +
        "at Bandaranaike International Airport Katunayake is the sole handling agent for\n" +
        "all airlines operating into Sri Lanka and moves over 200,000 metric tonnes of\n" +
        "cargo annually offering the most sophisticated storage and efficient handling.\n" +
        "We provide customers with the fastest service in delivery and collection and\n" +
        "have set up express channels for urgent and courier consignments.<o:p></o:p></span></p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">Our advanced automated cargo tracking\n" +
        "system,&nbsp;</span><u><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n" +
        "mso-fareast-font-family:&quot;Times New Roman&quot;;color:#3366FF\"><a href=\"http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login\" target=\"_blank\"><span style=\"color:#3366FF\">SkyChain</span></a></span></u><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">&nbsp;efficient handling operations and tracks\n" +
        "each shipment from the point of reservation through to the final delivery.<o:p></o:p></span></p><p>\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n" +
        "</p><p class=\"MsoNormal\" style=\"margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;\"><span style=\"font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n" +
        "&quot;Times New Roman&quot;;color:#666666\">We thank you for visiting our website,\n" +
        "www.srilankancargo.com and invite you to visit us again. Please feel free\n" +
        "to contact us if you have any ideas and suggestions that would help us to\n" +
        "improve our service to serve you better in the future.<o:p></o:p></span></p>"
    }
  ]

  /*---our vision-------*/

  ourVision = [
    {
      id: "1",
      vision_title: "our vision",
      vision_content: 'We aspire to be the airline of choice for travelers seeking a unique, authentic Sri Lankan experience. delivered with warmth, care, and hospitality.',
      vision_ImgURL: 'assets/images/our-story/our-vision.jpg'
    }
  ]

  /*-----our mission----*/
  ourMission = [
    {
      id: "1",
      mission_title: "our mission",
      mission_content: 'To grow a sustainable, profitable airline that promotes Sri Lanka to the world, supports tourism, Sri Lankans overseas and the national economy whilst developing an air transport hub taking advantage our unique Indian Ocean location. To be an aviation centre of excellence, developing talent for the Airline and the wider industry. We are committed to do a business in an ethical manner, which yields is long-term, sustainable benefits for the country and the communities we serve.',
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
