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
        thumb_content:'<div><p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA.</p>\n' +
          '  <p>Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p>\n' +
          '  <p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p>\n' +
          '  \t<ul><li>Reservation – this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines’ sales teams make reservations, however this could be done online via the airlines’ websites as well.</li>\n' +
          '      <li>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information.</li>\n' +
          '      <li>Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</li></ul></div>\n' +
          '        <ul><li style="margin-left: 50px;">AWB number</li>\n' +
          '          <li style="margin-left: 50px;">Shipper’s/agent’s name</li>\n' +
          '          <li style="margin-left: 50px;">Shipper’s/agents contact number</li>\n' +
          '          <li style="margin-left: 50px;">Number of pieces and weight</li>\n' +
          '          <li style="margin-left: 50px;">Dimension and volume of the package/s</li>\n' +
          '          <li style="margin-left: 50px;">Flight information (flight no/date, final destination, transfer point etc.)</li>\n' +
          '          <li style="margin-left: 50px;">Declaration for non-dangerous goods</li>\n' +
          '          <li style="margin-left: 50px;">Security declaration</li></ul>',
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
        thumb_content:'<p>Necessary approvals must be obtained from the relevant regulatory authorities before uplifting the shipment. Regulatory approvals for special cargo (depending on the nature of commodity) must be obtained from the state authorities listed below.</p>\n' +
          '<ul><li>Sri Lanka Customs - <a href="http://www.customs.gov.lk" target="_blank">http://www.customs.gov.lk</a></li>\n' +
          '  <li>Animal Quarantine Department - <a href="http://www.daph.gov.lk" target="_blank">http://www.daph.gov.lk</a></li>\n' +
          '  <li>Plant Quarantine Department - <a href="https://www.doa.gov.lk" target="_blank">https://www.doa.gov.lk</a></li>\n' +
          '  <li>Atomic Energy Regulatory Council for Radioactive shipments - <a href="http://www.aerc.gov.lk" target="_blank">http://www.aerc.gov.lk</a></li>\n' +
          '  <li>Civil Aviation Authority of Sri Lanka for class 1 Dangerous Goods, Weapons including Sport guns - <a href="http://www.caa.lk/" target="_blank">http://www.caa.lk/</a></li></ul>\n' +
          '\n' +
          '<p><b>Note:</b> The final authority is granted by Sri Lanka Customs for exportation of any cargo from Sri Lanka to other countries on any airline.</p>',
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
        thumb_content:'<div>Special attention is paid when accepting, handling and storing the types of cargo listed below, in order to prevent damage, leakage, pilferage and or unlawful act/interference or theft.</div>\n' +
          '<ul><li>Dangerous Goods</li>\n' +
          '  <li>Live animals</li>\n' +
          '  <li>Valuable cargo</li>\n' +
          '  <li>Time and temperature sensitive healthcare products</li>\n' +
          '  <li>Perishable cargo</li>\n' +
          '  <li>Human remains</li>\n' +
          '  <li>Diplomatic mails</li>\n' +
          '  <li>Outsized/heavy cargo</li>\n' +
          '  <li>Live Human organs</li></ul>',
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
        thumb_content:'<p>A shipment could be tendered to SriLankan cargo acceptance counter under e-AWB process and shipper/agent must execute the AWB through the relevant airline website or common platform (service provider). Accurate shipment information must be updated in the system before delivering it to the cargo terminal.</p>',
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
        thumb_content:'<p>All items of cargo must be properly packed and labelled by the shipper/agent before delivering them to the acceptance counter. The types of cargo listed below must be packed appropriately in accordance with the regulations stipulated in the applicable IATA handling manuals</p>\n' +
          '<ul><li>Dangerous Goods Regulations- Only authorized agent could offer dangerous goods cargo for air transportation. Shipper/agent must have a license from Civil Aviation Authority of Sri Lanka to handle, pack and prepare documents in relation to Dangerous Goods.</li>\n' +
          '  <li>Live Animal Regulations</li>\n' +
          '  <li>Perishable Regulations</li></ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Acceptance Cut Off time',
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
        thumb_content:'<p>SriLankan Cargo maintains acceptance cut-off times based on commodities. The shipper/agent is liable to pay Delay Handling Charges (DHC) in the event of failing to handover cargo before the stipulated cutoff times.</p>\n' +
          '<table class="table table-bordered">\n' +
          '  <tbody>\n' +
          '    <tr>\n' +
          '      <td><br></td>\n' +
          '      <td style="text-align: center; ">Commodity</td>\n' +
          '      <td style="text-align: center; ">Cut off time</td></tr>\n' +
          '    <tr>\n' +
          '      <td>01</td>\n' +
          '      <td>General Cargo</td>\n' +
          '      <td>12hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>02</td>\n' +
          '      <td>Betel leaves/GOH/VAL Cargo</td>\n' +
          '      <td>06hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>03</td>\n' +
          '      <td>Perishable cargo except betel leaves</td>\n' +
          '      <td>05hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>04</td>\n' +
          '      <td>Tuna Fish/Edible Fish</td>\n' +
          '      <td>05hours - STD<br></td></tr>\n' +
          '    <tr>\n' +
          '      <td>05</td>\n' +
          '      <td>Live fish/sample shipment up to 50kg</td>\n' +
          '      <td>04hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>06</td>\n' +
          '      <td>*Courier materials/Newspapers</td>\n' +
          '      <td>03hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>07</td>\n' +
          '      <td>Live animals/Diplomatic mail/Human Remains (HUM) &amp; Live Human Organs (LHO)</td>\n' +
          '      <td>02hours - STD</td></tr>\n' +
          '  </tbody>\n' +
          '</table>',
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
        thumb_content:'<ul><li><b>Delay Handling charges (DHC)</b> - Rs.8.00 per Kg (chargeable weight)</li>\n' +
          '  <li><b>Express Handling Charges (EHS)</b> - 15% of the weight charge applicable only courier shipments.</li>\n' +
          '  <li><b>Security screening charges</b> - any commodity of shipment shall be checked (screened) by SriLankan security before uplifting on any aircraft to any destination from BIA. Applicable charges are levied at acceptance based on commodity type.</li>\n' +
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
