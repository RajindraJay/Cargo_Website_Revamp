import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ulds-pg',
  templateUrl: './ulds-pg.component.html',
  styleUrls: ['./ulds-pg.component.scss']
})
export class UldsPgComponent implements OnInit {
    /*-----Main Banner-----------*/
    uldsBanner = [
      {
        id: '1',
        banner_heading: 'ULDs',
        banner_desc:
          '<p>SriLankan cargo has the most economical global distribution cargo service for general freight. This service is available on all SriLankan Airlines flights. Registered users can make reservations online. If you are not already registered, you may register online or contact one of the SriLankan Cargo offices for further details.<br></p>',
        banner_image: 'assets/images/ulds-page/product-banner.jpg',
      },
    ];


        /*---------product category items--------*/
        uldData=[
          {
            id: '1',
            thumb_view_type:"",
            thumb_btn_redirect:"on",
            thumb_title: 'Regular Approvals',
            thumb_images: [
              'assets/images/product-categories-page/product-1.jpg',
            ],
            button_visibility:'d-none',
            thumb_btn_one_label:'Book Now',
            thumb_btn_one_resources:'',
            thumb_btn_one_redirectLink:'https://material.angular.io/guide/getting-started',
            thumb_btn_two_label:'Request Quote',
            thumb_btn_two_resources:'',
            thumb_btn_two_redirectLink:'https://ng-bootstrap.github.io/#/home',
            thumb_btn_two_icon:'',
            thumb_content:'<p class="MsoNormal"><font color="#000000">Fsdf chsd;uf iua sf gw s sudgf f</font><o:p></o:p></p><table class="MsoTableGrid" border="1" cellspacing="0" cellpadding="0" style="border: none;">\n' +
              ' <tbody><tr>\n' +
              '  <td width="208" valign="top" style="width:155.8pt;border:solid windowtext 1.0pt;\n' +
              '  mso-border-alt:solid windowtext .5pt;padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">ggtryt<o:p></o:p></p>\n' +
              '  </td>\n' +
              '  <td width="208" valign="top" style="width:155.85pt;border:solid windowtext 1.0pt;\n' +
              '  border-left:none;mso-border-left-alt:solid windowtext .5pt;mso-border-alt:\n' +
              '  solid windowtext .5pt;padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">ghh<o:p></o:p></p>\n' +
              '  </td>\n' +
              '  <td width="208" valign="top" style="width:155.85pt;border:solid windowtext 1.0pt;\n' +
              '  border-left:none;mso-border-left-alt:solid windowtext .5pt;mso-border-alt:\n' +
              '  solid windowtext .5pt;padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">ghfh<o:p></o:p></p>\n' +
              '  </td>\n' +
              ' </tr>\n' +
              ' <tr>\n' +
              '  <td width="208" valign="top" style="width:155.8pt;border:solid windowtext 1.0pt;\n' +
              '  border-top:none;mso-border-top-alt:solid windowtext .5pt;mso-border-alt:solid windowtext .5pt;\n' +
              '  padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">gfgjh<o:p></o:p></p>\n' +
              '  </td>\n' +
              '  <td width="208" valign="top" style="width:155.85pt;border-top:none;border-left:\n' +
              '  none;border-bottom:solid windowtext 1.0pt;border-right:solid windowtext 1.0pt;\n' +
              '  mso-border-top-alt:solid windowtext .5pt;mso-border-left-alt:solid windowtext .5pt;\n' +
              '  mso-border-alt:solid windowtext .5pt;padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">jgk<o:p></o:p></p>\n' +
              '  </td>\n' +
              '  <td width="208" valign="top" style="width:155.85pt;border-top:none;border-left:\n' +
              '  none;border-bottom:solid windowtext 1.0pt;border-right:solid windowtext 1.0pt;\n' +
              '  mso-border-top-alt:solid windowtext .5pt;mso-border-left-alt:solid windowtext .5pt;\n' +
              '  mso-border-alt:solid windowtext .5pt;padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">kkjf<o:p></o:p></p>\n' +
              '  </td>\n' +
              ' </tr>\n' +
              ' <tr>\n' +
              '  <td width="208" valign="top" style="width:155.8pt;border:solid windowtext 1.0pt;\n' +
              '  border-top:none;mso-border-top-alt:solid windowtext .5pt;mso-border-alt:solid windowtext .5pt;\n' +
              '  padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">yu<o:p></o:p></p>\n' +
              '  </td>\n' +
              '  <td width="208" valign="top" style="width:155.85pt;border-top:none;border-left:\n' +
              '  none;border-bottom:solid windowtext 1.0pt;border-right:solid windowtext 1.0pt;\n' +
              '  mso-border-top-alt:solid windowtext .5pt;mso-border-left-alt:solid windowtext .5pt;\n' +
              '  mso-border-alt:solid windowtext .5pt;padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">gdfu<o:p></o:p></p>\n' +
              '  </td>\n' +
              '  <td width="208" valign="top" style="width:155.85pt;border-top:none;border-left:\n' +
              '  none;border-bottom:solid windowtext 1.0pt;border-right:solid windowtext 1.0pt;\n' +
              '  mso-border-top-alt:solid windowtext .5pt;mso-border-left-alt:solid windowtext .5pt;\n' +
              '  mso-border-alt:solid windowtext .5pt;padding:0in 5.4pt 0in 5.4pt">\n' +
              '  <p class="MsoNormal" style="margin-bottom:0in;line-height:normal">jhjf<o:p></o:p></p>\n' +
              '  </td>\n' +
              ' </tr>\n' +
              '</tbody></table><p>\n' +
              '\n' +
              '\n' +
              '\n' +
              '</p><p class="MsoNormal"><o:p>&nbsp;</o:p></p>',
          }
        ]



  constructor() { }

  ngOnInit(): void {
  }

}
