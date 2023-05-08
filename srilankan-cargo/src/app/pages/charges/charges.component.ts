import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ContentServices } from 'src/content.service';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
import { MatTabGroup } from '@angular/material/tabs';
@Component({
  selector: 'app-charges',
  templateUrl: './charges.component.html',
  styleUrls: ['./charges.component.scss'],
})
export class ChargesComponent implements AfterViewInit {
  pdfView =false;
  visibility = 'd-none';

  @ViewChild('tabGroup') tabGroup?:MatTabGroup;
  selectedTabIndex?:number;



  /*-----Main Banner-----------*/
  chargesBanner = [
    {
      id: '1',
      banner_heading: 'Charges',
      banner_desc: '',
      banner_image: 'assets/images/charges/product-banner.jpg',
    },
  ];

  /**----------Cargo Charges Tab---------- */
  cargoCharges_Tab = [
    {
      id: '0',
      tab_label: 'Import Charges',
      pdf_visibility: '',
      pdf_url: '/assets/pdf/charges/import-charges.pdf',
      content:
        '<br><br><p>Revised CARGO charges structure with effect from 01/11/2022</p><p>All charges are based on the chargeable weight.</p><p>Day of arrival and following two working days will be free.</p><p>A week is calculated as each 07 days period from the day on which the consignment arrived inclusive of any/all weekends and/or other holidays.</p><p><br></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">Value added tax</span></b></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757"><br></span></b></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757"><o:p></o:p></span></b></p><p class="MsoNormal" style="background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><font color="#636363">Social Security Contribution Levy - <span style="font-size: 9.5pt; line-height: 107%; font-family: Arial, sans-serif;">2.5% of the total amount of warehouse charges</span><o:p></o:p></font></p><p class="MsoNormal" style="background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-size: 9.5pt; line-height: 107%; font-family: Arial, sans-serif;"><font color="#636363">Value Added Tax - 15% of the total amount of the receipt will be levied\n' +
        'as VAT<o:p></o:p></font></span></p><p class="MsoNormal" style="margin-top: 1.5pt; line-height: 19.2pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-size: 9.5pt; font-family: Arial, sans-serif;"><font color="#636363">SVAT facility is available for SVAT registered customers.</font></span><span style="font-size: 9.5pt; font-family: Arial, sans-serif;"><font color="#636363">&nbsp;</font><font color="#000000"><o:p></o:p></font></span></p><p class="MsoNormal" style="margin: 1.5pt 0in; line-height: 19.2pt; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><span style="font-size:\n' +
        '9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
        'color:#666666">NOTE: NO WAREHOUSE CHARGES WILL BE LEVIED ON HUMAN REMAINS<o:p></o:p></span></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">&nbsp;</span></b></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">Sri Lanka Customs charges<o:p></o:p></span></b></p><p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(102, 102, 102); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Please visit–</span><a href="http://www.customs.gov.lk/" target="_blank"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">&nbsp;</span></a><a href="http://www.customs.gov.lk" target="_blank">www.customs.gov.lk</a></p><p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><a href="http://www.customs.gov.lk/" target="_blank"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><br></span></a><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">Plant Quarantine charges<o:p></o:p></span></b></p><p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(102, 102, 102); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Please visit –&nbsp;</span><a href="http://www.agridept.gov.lk" target="_blank">www.agridept.gov.lk</a><a href="http://www.agridept.gov.lk/" target="_blank"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"></span></a></p><p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><a href="http://www.agridept.gov.lk/" target="_blank"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><br></span></a><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">Animal Quarantine charges<o:p></o:p></span></b></p><p>\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '</p><p class="MsoNormal"><span style="font-size: 9.5pt; line-height: 107%; font-family: Arial, sans-serif; color: rgb(102, 102, 102); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Please visit –&nbsp;</span><a href="http://www.daph.gov.lk/" target="_blank"><span style="font-size: 9.5pt; line-height: 107%; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">www.daph.gov.lk</span></a><o:p></o:p></p>',
    },
    {
      id: '1',
      tab_label: 'Transshipment Charges',
      pdf_visibility: 'd-none',
      pdf_url: '',
      content: '',
    },
    {
      id: '2',
      tab_label: 'Export Charges',
      pdf_visibility: '',
      pdf_url: '/assets/pdf/charges/export-charges.pdf',
      content:
        '<p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">Sri Lanka Customs charges<o:p></o:p></span></b></p><p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(102, 102, 102); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Please visit–&nbsp;</span><a href="http://www.customs.gov.lk/" target="_blank"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">www.customs.gov.lk</span></a><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">Plant Quarantine charges<o:p></o:p></span></b></p><p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(102, 102, 102); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Please visit –&nbsp;</span><a href="http://www.agridept.gov.lk/" target="_blank"><span style="font-size: 9.5pt; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">www.agridept.gov.lk</span></a><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;"><o:p></o:p></span></p><p class="MsoNormal" style="margin-bottom: 6pt; line-height: normal; background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;"><b><span style="font-size:10.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
        '&quot;Times New Roman&quot;;color:#575757">Animal Quarantine charges<o:p></o:p></span></b></p><p>\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '\n' +
        '</p><p class="MsoNormal"><span style="font-size: 9.5pt; line-height: 107%; font-family: Arial, sans-serif; color: rgb(102, 102, 102); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">Please visit –&nbsp;</span><a href="http://www.daph.gov.lk/" target="_blank"><span style="font-size: 9.5pt; line-height: 107%; font-family: Arial, sans-serif; color: rgb(51, 102, 255); background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial;">www.daph.gov.lk</span></a><o:p></o:p></p>',
    },
  ];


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
    CompoentList: ['COM052', 'COM053'],
    LanguageCode: 'CLG001',
  };

  activePdfFile = this.cargoCharges_Tab[0];
  ngAfterViewInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.cargoCharges_Tab = JSON.parse(result[0].subComponent);
      this.chargesBanner = JSON.parse(result[1].subComponent);
    },
   
    );


    this.onTabChange({index:0})
    setTimeout(() => (this.pdfView = true), 50);

   
  }



  onTabChange(event: any) {
    console.log(event)
    setTimeout(() => {
      if (this.activePdfFile != this.cargoCharges_Tab[event.index]) {
        this.activePdfFile = this.cargoCharges_Tab[event.index];
      }
    }, 50); // Change this delay to a value that works for your use case
  }
}
