import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-charges',
  templateUrl: './charges.component.html',
  styleUrls: ['./charges.component.scss']
})
export class ChargesComponent implements OnInit {
    /*-----Main Banner-----------*/
    chargesBanner = [
      {
        id: '1',
        banner_heading: 'Charges',
        banner_desc:
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.<br></p>',
        banner_image: 'assets/images/charges/product-banner.jpg',
      },
    ];

    /**----------Cargo Charges Tab---------- */
    cargoCharges_Tab=[
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"",
        thumb_title: 'Import Charges',
        thumb_images: [

        ],
        button_visibility:'',
        thumb_btn_one_label:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'',
        thumb_btn_two_label:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'',
        thumb_btn_two_icon:'',
        thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
        pdf_viewer:"true",
        pdf_url:""
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"",
        thumb_title: 'Transsipment Charges',
        thumb_images: [

        ],
        button_visibility:'',
        thumb_btn_one_label:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'',
        thumb_btn_two_label:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'',
        thumb_btn_two_icon:'',
        thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
        pdf_viewer:"true",
        pdf_url:""
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"",
        thumb_title: 'Export Charges',
        thumb_images: [

        ],
        button_visibility:'',
        thumb_btn_one_label:'',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'',
        thumb_btn_two_label:'',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'',
        thumb_btn_two_icon:'',
        thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
        pdf_viewer:"true",
        pdf_url:""
      },
    ]


  constructor() { }

  ngOnInit(): void {
  }

}
