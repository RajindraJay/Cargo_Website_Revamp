import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-restricted-commodities',
  templateUrl: './restricted-commodities.component.html',
  styleUrls: ['./restricted-commodities.component.scss']
})
export class RestrictedCommoditiesComponent implements OnInit {

  /*-----Main Banner-----------*/
     restrictedCommoditiesBanner = [
      {
        id: '1',
        banner_heading: 'Restricted Commodities',
        banner_desc:
          "Certain items of carriage are categorized as \"restricted items \". Conditions of carriage for these items change occasionally due to amendments made to existing laws or when new laws are implemented in countries of the SriLankan Airlines network. We encourage you to check this site frequently and contact us if you need any assistance. ",
        banner_image: 'assets/images/restricted-commodities/product-banner.jpg',
      },
    ];

    inquiryHeader = [
      {
        id: '1',
        inq_heading: 'Restricted Commodities',
        inq_desc:
          "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and ",
      },
    ];



    /**---------Restricted Commodity context------ */
    inquiryContent=[
      {
        inquery_index:"1",
        inq_Q:"What items are not accepted by SriLankan Cargo ?",
        inq_A:'<table border="0" cellpadding="0" cellspacing="0" width="100%" style="color: rgb(102, 102, 102); font-family: Arial; font-size: 12.8px; background-color: rgb(255, 255, 255);"><tbody><tr><td width="3%"><div align="right">-</div></td><td width="3%">&nbsp;</td><td width="94%">Any endangered species.</td></tr><tr><td><div align="right">&nbsp;-</div></td><td>&nbsp;</td><td>Crocodile skin products (bags, shoes, etc ...).</td></tr><tr><td height="19" valign="top"><div align="right">-<br></div></td><td>&nbsp;</td><td>Antiques (export only).<br></td></tr><tr><td height="19" valign="top"><div align="right">-<br></div></td><td>&nbsp;</td><td>Shark Fins.<br></td></tr><tr><td height="19" valign="top"><div align="right">-<br></div></td><td>&nbsp;</td><td>Hunting trophies.</td></tr></tbody></table>'
      },
      {
        inquery_index:"2",
        inq_Q:"Do I need to obtain prior approval for the shipment of live animals?",
        inq_A:'<p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          'normal"><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:\n' +
          '&quot;Times New Roman&quot;;color:#666666">Live Animals will not be accepted without the\n' +
          'approval from the Department of Animal Production &amp; Health (Sri Lanka).&nbsp;The\n' +
          'shipper is requested to produce the permit obtained from the said Department\n' +
          'before making reservations.<br>\n' +
          '<br>\n' +
          'For approval please contact the Department of Animal Health, Sri Lanka by visiting&nbsp;their\n' +
          'website&nbsp;</span><u><span style="font-size:9.5pt;font-family:&quot;Arial&quot;,sans-serif;\n' +
          'mso-fareast-font-family:&quot;Times New Roman&quot;;color:#3366FF"><a href="http://www.daph.gov.lk/" target="_blank"><span style="color:#3366FF">www.daph.gov.lk</span></a><o:p></o:p></span></u></p>'
      },
      {
        inquery_index:"3",
        inq_Q:"Do you airfreight live animals on all your aircrafts?",
        inq_A:'<p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          'normal"><span style="font-size:9.5pt;line-height:107%;\n' +
          'font-family:&quot;Arial&quot;,sans-serif;mso-fareast-font-family:&quot;Times New Roman&quot;;\n' +
          'color:#666666;mso-ansi-language:EN-US;mso-fareast-language:EN-US;mso-bidi-language:\n' +
          'AR-SA">No. To obtain information on the aircrafts that are eligible to carry\n' +
          'live animals, please contact <span style="background-image: initial; background-position: initial; background-size: initial; background-repeat: initial; background-attachment: initial; background-origin: initial; background-clip: initial; background-color: rgb(255, 255, 255);"><a href="Tel:0197333222">0197333222</a>.</span></span><br></p>'
      },
      {
        inquery_index:"4",
        inq_Q:"What items need prior approval for carriage ?",
        inq_A:'<table class="MsoNormalTable" border="0" cellspacing="0" cellpadding="0" width="100%" style="width:100.0%;mso-cellspacing:0in;mso-yfti-tbllook:1184;mso-padding-alt:\n' +
          ' 0in 0in 0in 0in">\n' +
          ' <tbody><tr>\n' +
          '  <td valign="top" style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">01)&nbsp;&nbsp;&nbsp;&nbsp; Any single item weighing over 150\n' +
          '  Kilograms<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">02)\n' +
          '  &nbsp;&nbsp;&nbsp;&nbsp;All valuables<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">03)\n' +
          '  &nbsp;&nbsp;&nbsp;&nbsp;Live animals<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">04)\n' +
          '  &nbsp;&nbsp;&nbsp;&nbsp;Dry ice<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">05) &nbsp;&nbsp;&nbsp;&nbsp;Radioactive materials<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">06)\n' +
          '  &nbsp;&nbsp;&nbsp;&nbsp;Dangerous Goods<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">07)\n' +
          '  &nbsp;&nbsp;&nbsp;&nbsp;Firearms/weapons including sport weapons<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          ' <tr>\n' +
          '  <td style="padding:0in 0in 0in 0in">\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">08)\n' +
          '  &nbsp;&nbsp;&nbsp;&nbsp;Human Remain<o:p></o:p></span></p>\n' +
          '  <p class="MsoNormal" style="margin-bottom:0in;margin-bottom:.0001pt;line-height:\n' +
          '  normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
          '  mso-fareast-font-family:&quot;Times New Roman&quot;">09)&nbsp;&nbsp;&nbsp;&nbsp;\n' +
          '  Live human organs<o:p></o:p></span></p>\n' +
          '  </td>\n' +
          ' </tr>\n' +
          '</tbody></table>'
      }
    ]

    constructor(private contentServices: ContentServices) { }
    data: any = {
      PageCode: 'PA002',
      InnerPageCode: 'IP010',
      CompoentList: ['COM060','COM061','COM062'],
      LanguageCode: 'CLG001',
    };

    newinquiryHeader: any;

  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.restrictedCommoditiesBanner = JSON.parse(result[0].subComponent);
      this.inquiryHeader = JSON.parse(result[1].subComponent);
      this.inquiryContent = JSON.parse(result[2].subComponent);
    });
    for(var commo of this.inquiryHeader){
        this.newinquiryHeader = commo
    }
  }

}
