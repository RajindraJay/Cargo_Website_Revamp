import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-conditions',
  templateUrl: './conditions.component.html',
  styleUrls: ['./conditions.component.scss']
})
export class ConditionsComponent implements OnInit {
  /*-----Main Banner-----------*/
  conditionsBanner = [
    {
      id: '1',
      banner_heading: 'Conditions of Carriage',
      banner_desc:
        '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.<br></p>',
      banner_image: 'assets/images/conditions/product-banner.jpg',
    },
  ];

   // Cargo Tabs Section One
   cargoCenterTab_one=[
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Definitions',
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
      thumb_content:'',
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
  constructor() { }

  ngOnInit(): void {
  }

}
