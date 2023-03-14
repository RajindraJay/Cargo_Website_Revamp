import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-cargo-center',
  templateUrl: './cargo-center.component.html',
  styleUrls: ['./cargo-center.component.scss']
})
export class CargoCenterComponent implements OnInit {
     /*-----Main Banner-----------*/
     cargoCenterBanner = [
      {
        id: '1',
        banner_heading: 'Cargo Center',
        banner_desc:
          'The perfect hub in the ocean in South Asia, SriLankan Cargo flagship facility is conveniently located within the premises of the Bandaranaike International Airport, offering over 25,000 square metres of storage space. As the cargo arm of the award-wnning National Carrier of Sri Lanka, it enjoys the unparalleled advantage of being strategically positioned in the Indian Ocean between the commercial centres of the East and West.',
        banner_image: 'assets/images/cargo-center/product-banner.jpg',
      },
    ];


    // Cargo Tabs Section One
    cargoCenterTab_one=[
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Exports',
        thumb_images: [

        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_content:'<p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;line-height:19.2pt"><span style="font-size:9.5pt;font-family:\n' +
          '&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;color:#666666">All\n' +
          'items of cargo need to be delivered to the acceptance counter at Bandaranaike\n' +
          'International Airport, SriLankan Cargo terminal 5, Katunayake for air\n' +
          'transportation. SriLankan Airlines is the sole ground handling agent at BIA.<br>\n' +
          'Accepting and handling of any type of cargo is done by dedicated, trained and\n' +
          'qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo\n' +
          'terminal.<br>\n' +
          'A shipment cannot be transported by air without being booked and only booked\n' +
          'shipments are accepted for air transportation at the acceptance counter. The\n' +
          'shipper/agent should ensure that all items of cargo should fulfil the below\n' +
          'criteria.<o:p></o:p></span></p><p class="MsoNormal" style="margin-bottom: 7.5pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">\n' +
          '\n' +
          '</p><ul type="disc">\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Reservation – this could be\n' +
          '     done in advance through any carrier which operates to Colombo or via\n' +
          '     Colombo to other destinations. Mostly, the airlines’ sales teams make\n' +
          '     reservations, however this could be done online via the airlines’ websites\n' +
          '     as well.<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Airway bill number- unique\n' +
          '     number is allocated for each shipment indicating shipper/consignee details\n' +
          '     and all other information.<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Shipper/freight forwarder or\n' +
          '     his authorized agent is liable to declare following shipment details in\n' +
          '     the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo\n' +
          '     to the acceptance counter. Shipper/freight forwarder or his authorized\n' +
          '     agent could tender the goods to the acceptance counter, provided that they\n' +
          '     comply with the regulatory and other requirements.<o:p></o:p></span></li>\n' +
          ' <ul type="disc">\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">AWB number<o:p></o:p></span></li>\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">Shipper’s/agent’s name<o:p></o:p></span></li>\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">Shipper’s/agents contact\n' +
          '      number<o:p></o:p></span></li>\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">Number of pieces and weight<o:p></o:p></span></li>\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">Dimension and volume of the\n' +
          '      package/s<o:p></o:p></span></li>\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">Flight information (flight\n' +
          '      no/date, final destination, transfer point etc.)<o:p></o:p></span></li>\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">Declaration for non-dangerous\n' +
          '      goods<o:p></o:p></span></li>\n' +
          '  <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '      auto;text-align:justify;line-height:19.2pt;mso-list:l0 level2 lfo1;\n' +
          '      tab-stops:list 1.0in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '      mso-fareast-font-family:&quot;Times New Roman&quot;">Security declaration<o:p></o:p></span></li>\n' +
          ' </ul>\n' +
          '</ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Regular Approvals',
        thumb_images: [

        ],
        button_visibility:'d-none',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_content:'<p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;text-align:justify;line-height:19.2pt"><span style="font-size:\n' +
          '9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          'color:#666666">Necessary approvals must be obtained from the relevant\n' +
          'regulatory authorities before uplifting the shipment. Regulatory approvals for\n' +
          'special cargo (depending on the nature of commodity) must be obtained from the\n' +
          'state authorities listed below.<o:p></o:p></span></p><ul type="disc">\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Sri Lanka Customs -&nbsp;</span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;;color:#3366FF"><a href="http://www.customs.gov.lk/"><span style="color: rgb(51, 102, 255);">http://www.customs.gov.lk</span></a></span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;"><o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Animal Quarantine\n' +
          '     Department-&nbsp;</span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;;color:#3366FF"><a href="http://www.daph.gov.lk/"><span style="color: rgb(51, 102, 255);">http://www.daph.gov.lk</span></a></span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;"><o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Plant Quarantine Department-&nbsp;</span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;;color:#3366FF"><a href="https://www.doa.gov.lk/"><span style="color: rgb(51, 102, 255);">https://www.doa.gov.lk</span></a></span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;"><o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Atomic Energy Regulatory\n' +
          '     Council for Radioactive shipments-&nbsp;</span><span style="font-size:\n' +
          '     9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '     color:#3366FF"><a href="http://www.aerc.gov.lk/"><span style="color: rgb(51, 102, 255);">http://www.aerc.gov.lk</span></a></span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;"><o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Civil Aviation Authority of Sri\n' +
          '     Lanka for class 1 Dangerous Goods, Weapons including Sport guns</span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;;color:#3366FF"><a href="http://www.caa.lk/"><span style="color: rgb(51, 102, 255);">http://www.caa.lk/</span></a></span><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;"><o:p></o:p></span></li>\n' +
          '</ul><p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;line-height:19.2pt">\n' +
          '\n' +
          '\n' +
          '\n' +
          '</p><p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;text-align:justify;line-height:19.2pt"><b><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '&quot;Times New Roman&quot;;color:#666666">Note:</span></b><span style="font-size:9.5pt;\n' +
          'font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          'color:#666666">&nbsp;The final authority is granted by Sri Lanka Customs for\n' +
          'exportation of any cargo from Sri Lanka to other countries on any airline.<o:p></o:p></span></p><ul type="disc"><ul type="disc">\n' +
          ' </ul>\n' +
          '</ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Special Handling Cargo',
        thumb_images: [

        ],
        button_visibility:'d-none',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_content:'<p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;text-align:justify;line-height:19.2pt"><span style="font-size:\n' +
          '9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          'color:#666666">Special attention is paid when accepting, handling and storing\n' +
          'the types of cargo listed below, in order to prevent damage, leakage, pilferage\n' +
          'and or unlawful act/interference or theft.<o:p></o:p></span></p><p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;text-align:justify;line-height:19.2pt">\n' +
          '\n' +
          '</p><ul type="disc">\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Dangerous Goods<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Live animals<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Valuable cargo<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="background-color: rgb(255, 255, 255);">Time and temperature sensitive healthcare products</span><span style="background-color: lightgrey;"><o:p></o:p></span></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Perishable cargo<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Human remains<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Diplomatic mails<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Outsized/heavy cargo<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Live Human organs<o:p></o:p></span></li>\n' +
          '</ul><ul type="disc"><ul type="disc">\n' +
          ' </ul>\n' +
          '</ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'e-AWB',
        thumb_images: [

        ],
        button_visibility:'d-none',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_content:'<p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;text-align:justify;line-height:19.2pt"><span style="font-size:\n' +
          '9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          'color:#666666">A shipment could be tendered to SriLankan cargo acceptance\n' +
          'counter under e-AWB process and shipper/agent must execute the AWB through the\n' +
          'relevant airline website or common platform (service provider). Accurate\n' +
          'shipment information must be updated in the system before delivering it to the\n' +
          'cargo terminal.<o:p></o:p></span></p><ul type="disc">\n' +
          '</ul><ul type="disc"><ul type="disc">\n' +
          ' </ul>\n' +
          '</ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Packing',
        thumb_images: [

        ],
        button_visibility:'d-none',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_content:'<p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;text-align:justify;line-height:19.2pt"><span style="font-size:\n' +
          '9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          'color:#666666">All items of cargo must be properly packed and labelled by the\n' +
          'shipper/agent before delivering them to the acceptance counter. The types of\n' +
          'cargo listed below must be packed appropriately in accordance with the\n' +
          'regulations stipulated in the applicable IATA handling manuals<o:p></o:p></span></p><p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:1.5pt;\n' +
          'margin-left:0in;text-align:justify;line-height:19.2pt">\n' +
          '\n' +
          '</p><ul type="disc">\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Dangerous Goods Regulations-\n' +
          '     Only authorized agent could offer dangerous goods cargo for air\n' +
          '     transportation. Shipper/agent must have a license from Civil Aviation\n' +
          '     Authority of Sri Lanka to handle, pack and prepare documents in relation\n' +
          '     to Dangerous Goods.<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Live Animal Regulations<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Perishable Regulations<o:p></o:p></span></li>\n' +
          '</ul><ul type="disc">\n' +
          '</ul><ul type="disc"><ul type="disc">\n' +
          ' </ul>\n' +
          '</ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Acceptance Cut Off time',
        thumb_images: [
          "assets/images/cargo-center/acceptance-cut -off time.png"
        ],
        button_visibility:'d-none',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_content:'<div align="center">\n' +
          '\n' +
          '<table class="MsoNormalTable" border="1" cellspacing="1" cellpadding="0" width="0" style="width:525.0pt;mso-cellspacing:.7pt;border:solid #B0ADAD 1.0pt;\n' +
          ' mso-border-alt:solid #B0ADAD .75pt;mso-yfti-tbllook:1184;mso-padding-alt:0in 0in 0in 0in">\n' +
          ' <tbody><tr>\n' +
          '  <td width="47" style="width:15.0pt;border-top:none;border-left:none;border-bottom:\n' +
          '  solid #C2C2C2 1.0pt;border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:\n' +
          '  solid #C2C2C2 .75pt;mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;\n' +
          '  padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">&nbsp;<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td width="529" style="width:262.5pt;border:none;border-bottom:solid #B0ADAD 1.0pt;\n' +
          '  mso-border-bottom-alt:solid #B0ADAD .75pt;background:#666666;padding:3.75pt 7.5pt 0in 0in">\n' +
          '  <p class="MsoNormal" align="center" style="margin-top:7.5pt;margin-right:0in;\n' +
          '  margin-bottom:7.5pt;margin-left:0in;text-align:center;line-height:normal"><b><span style="font-size:9.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
          '  &quot;Times New Roman&quot;;color:white">Commodity<o:p></o:p></span></b></p>\n' +
          '  </td>\n' +
          '  <td width="124" style="width:75.0pt;border:none;border-bottom:solid #B0ADAD 1.0pt;\n' +
          '  mso-border-bottom-alt:solid #B0ADAD .75pt;background:#666666;padding:3.75pt 7.5pt 0in 0in">\n' +
          '  <p class="MsoNormal" align="center" style="margin-top:7.5pt;margin-right:0in;\n' +
          '  margin-bottom:7.5pt;margin-left:0in;text-align:center;line-height:normal"><b><span style="font-size:9.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
          '  &quot;Times New Roman&quot;;color:white">Cut off time<o:p></o:p></span></b></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">01<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">General Cargo<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">12hours -STD<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">02&nbsp;<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">Betel leaves/GOH/VAL Cargo<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">06hours -STD<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">03<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">Perishable cargo except betel leaves<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">05hours -STD<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">04<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">Tuna Fish/Edible Fish<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">05hours -STD<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">05<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">Live fish/sample shipment up to 50kg<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">04hours -STD<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">06<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">*Courier materials/Newspapers<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">03hours -STD<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">07<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">Live animals/Diplomatic mail/Human Remains (HUM) &amp; Live\n' +
          '  Human Organs (LHO)<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          '  <td style="border-top:none;border-left:none;border-bottom:solid #C2C2C2 1.0pt;\n' +
          '  border-right:solid #C2C2C2 1.0pt;mso-border-bottom-alt:solid #C2C2C2 .75pt;\n' +
          '  mso-border-right-alt:solid #C2C2C2 .75pt;background:#EBEBEB;padding:3.75pt 7.5pt 3.75pt 7.5pt">\n' +
          '  <p class="MsoNormal" style="margin-top:7.5pt;margin-right:0in;margin-bottom:\n' +
          '  7.5pt;margin-left:0in;line-height:normal"><span style="font-size:9.0pt;\n' +
          '  font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          '  color:#555555">02hours -STD<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          '</tbody></table>\n' +
          '\n' +
          '</div>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Charges',
        thumb_images: [

        ],
        button_visibility:'d-none',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
        thumb_btn_two_icon:'',
        thumb_content:'<ul type="disc">\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><b><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Delay Handling charges (DHC)</span></b><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;">- Rs.8.00 per Kg (chargeable weight)<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><b><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Express Handling Charges\n' +
          '     (EHS)&nbsp;</span></b><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">- 15% of the weight charge\n' +
          '     applicable only courier shipments.<o:p></o:p></span></li>\n' +
          ' <li class="MsoNormal" style="color:#666666;mso-margin-top-alt:auto;mso-margin-bottom-alt:\n' +
          '     auto;text-align:justify;line-height:19.2pt;mso-list:l0 level1 lfo1;\n' +
          '     tab-stops:list .5in"><b><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          '     mso-fareast-font-family:&quot;Times New Roman&quot;">Security screening charges</span></b><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '     &quot;Times New Roman&quot;">- any commodity of shipment shall be checked (screened)\n' +
          '     by SriLankan security before uplifting on any aircraft to any destination\n' +
          '     from BIA. Applicable charges are levied at acceptance based on commodity\n' +
          '     type.<o:p></o:p></span></li>\n' +
          '</ul><ul type="disc">\n' +
          '</ul><ul type="disc">\n' +
          '</ul><ul type="disc"><ul type="disc">\n' +
          ' </ul>\n' +
          '</ul>',
      }
    ]


    // Cargo Center Tabs Section Two
  cargoCenterTab_two=[
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Imports',
      thumb_images: [

      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
      thumb_btn_two_icon:'',
      thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
    },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Required Documents',
      thumb_images: [

      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
      thumb_btn_two_icon:'',
      thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
    },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Contact Details',
      thumb_images: [

      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
      thumb_btn_two_icon:'',
      thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
    },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Exports',
      thumb_images: [

      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
      thumb_btn_two_icon:'',
      thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
    },
  ]

  constructor(private contentServices: ContentServices,config: NgbModalConfig) {
    config.backdrop = 'static';
    config.keyboard = false;
   }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP009',
    CompoentList: ['COM049','COM050','COM051'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.cargoCenterBanner = JSON.parse(result[0].subComponent);
      this.cargoCenterTab_one = JSON.parse(result[1].subComponent);
      this.cargoCenterTab_two = JSON.parse(result[2].subComponent);
      //this.cargoCenterTab_one.forEach(ele => {
       // ele.thumb_images=ele.thumb_images.toString().split(',')
      //});
    });
  }

}
