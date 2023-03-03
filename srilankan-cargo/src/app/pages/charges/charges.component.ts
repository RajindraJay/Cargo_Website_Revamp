import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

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
      id:"1",
      tab_label:"Import Charges",
      pdf_visibility:"",
      pdf_url:"/assets/pdf/our-fleet/aerlingus_seat_maps.pdf",
      content:'<h5><span style="font-family: Roboto, &quot;Helvetica Neue&quot;, sans-serif;"><font color="#000000" style="">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</font></span><br></h5>',
     },
     {
      id:"1",
      tab_label:"Transsipment Charges",
      pdf_visibility:"",
      pdf_url:"/assets/pdf/our-fleet/Seatmap-A350.pdf",
      content:""
     },
     {
      id:"1",
      tab_label:"Export Charges",
      pdf_visibility:"d-none",
      pdf_url:"",
      content:""
     }
    ]

    
  constructor(private contentServices: ContentServices) { }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP009',
    CompoentList: ['COM052','COM053'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.cargoCharges_Tab = JSON.parse(result[0].subComponent);
      this.chargesBanner = JSON.parse(result[1].subComponent);
    });
  }

}
