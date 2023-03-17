import { Component, OnInit, ViewChild } from '@angular/core';
import { ContentServices } from 'src/content.service';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
@Component({
  selector: 'app-charges',
  templateUrl: './charges.component.html',
  styleUrls: ['./charges.component.scss']
})
export class ChargesComponent implements OnInit {
  pdfView=false;
  visibility="d-none"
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
      content:"<h5><span style=\"font-family: Roboto, &quot;Helvetica Neue&quot;, sans-serif;\"><font color=\"#000000\" style=\"\">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.</font></span><br></h5>"
     }
    ]


  activePdfFile=this.cargoCharges_Tab[0]
  onTabChange(event: any) {
    setTimeout(() => {
      if(this.activePdfFile!=this.cargoCharges_Tab[event.index]){
        this.activePdfFile = this.cargoCharges_Tab[event.index];
      }

    }, 50); // Change this delay to a value that works for your use case
  }


  constructor(private contentServices: ContentServices) {
    pdfDefaultOptions.assetsFolder = 'assets/ng-pdf-config';
  }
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
    setTimeout(() => this.pdfView = true, 10);

  }








}
