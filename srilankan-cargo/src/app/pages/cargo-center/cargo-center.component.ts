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
          '<p>The Hub in the Ocean, our Cargo Centre which is conveniently located in the premises of the Bandaranaike International Airport with an impressive storage space of over 25,000 square meters has an unparalleled advantage of being strategically positioned in the Indian Ocean between the commercial centers of the East and West. <br></p>',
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
        thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA. Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p><p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p><p>Reservation - this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines\' sales teams make reservations, however this could be done online via the airlines\' websites as well.</p><p>Airway bill number- unique number is allocated for each shipment indicating shipper/consignee details and all other information. Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</p><p>• AWB number</p><p>• Shipper\'s/agent\'s name</p><p>• Shipper\'s/agents contact number</p><p>• Number of pieces and weight</p><p>• Dimension and volume of the package/s</p><p>• Flight information (flight no/date, final destination, transfer point etc.)</p><p>• Declaration for non-dangerous goods</p><p>• Security declaration</p>',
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
        thumb_content:'<p><span style="font-family: Helvetica;">the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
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
        thumb_content:'<p><span style="font-family: Helvetica;">the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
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
        thumb_content:'<p><span style="font-family: Helvetica;">the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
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
        thumb_content:'<p><span style="font-family: Helvetica;">the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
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
        thumb_content:'<p><span style="font-family: Helvetica;">the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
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
        thumb_content:'<p><span style="font-family: Helvetica;">the ease of modern air travel harmoniously blends in with the uniqueness of Sri Lanka. With cabins illustrated by motifs featuring the diversity and beauty of the island’s flora and fauna, they feature the latest amenities.</span></p><p><span style="font-family: Helvetica;">Enjoy your flight and relax in greater comfort on-board in our enhanced Business Class, designed to pamper. With seats that transform into full flat beds, extra space, on-demand entertainment and direct aisle access, our new and enhanced Business Class makes you feel right at home at 35,000ft.</span></p><p><span style="font-family: Helvetica;">Our comfortable Economy Class sector provides a pleasant flying experience, and lets you relax to the latest movies on-demand, while lavishing in the true SriLankan Airlines hospitality that we are renowned for. With mood-lighting and in-seat power for portable electronic devices across all classes – you can also stay connected and be productive throughout the flight with Wi-Fi and mobile phone connectivity. Surf the internet, send an email, and make a call or text your friends – all while you fly.</span></p>',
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
