import { Component, OnInit } from '@angular/core';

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
          "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and ",
        banner_image: 'assets/images/restricted-commodities/product-banner.jpg',
      },
    ];


    /**---------Restricted Commodity context------ */
    inquiryContent=[
      {
        inq_Q:"What items are not accepted by SriLankan Cargo ?",
        inq_A:'<table border="0" cellpadding="0" cellspacing="0" width="100%" style="color: rgb(102, 102, 102); font-family: Arial; font-size: 12.8px; background-color: rgb(255, 255, 255);"><tbody><tr><td width="3%"><div align="right">-</div></td><td width="3%">&nbsp;</td><td width="94%">Any endangered species.</td></tr><tr><td><div align="right">&nbsp;-</div></td><td>&nbsp;</td><td>Crocodile skin products (bags, shoes, etc ...).</td></tr><tr><td height="19" valign="top"><div align="right">-<br></div></td><td>&nbsp;</td><td>Antiques (export only).<br></td></tr><tr><td height="19" valign="top"><div align="right">-<br></div></td><td>&nbsp;</td><td>Shark Fins.<br></td></tr><tr><td height="19" valign="top"><div align="right">-<br></div></td><td>&nbsp;</td><td>Hunting trophies.</td></tr></tbody></table>'
      },
      {
        inq_Q:"Do I need to obtain prior approval for the shipment of live animals ?",
        inq_A:'<div><font color="#666666" face="Arial"><span style="font-size: 12.8px;">Live Animals will not be accepted without the approval from the Department of Animal Health (Sri Lanka). The shipper is requested to produce the permit obtained from the said Department before making&nbsp; reservations.</span></font></div><div><font color="#666666" face="Arial"><span style="font-size: 12.8px;"><br></span></font></div><div><font color="#666666" face="Arial"><span style="font-size: 12.8px;">For approval please contact the Department of Animal Health, Sri Lanka on Telefax: 0094 1 2448683 or visit their website www.daph.gov.lk</span></font></div>'
      }
    ]

    ex_1='<table cellspacing="0" cellpadding="0" style="color: rgb(102, 102, 102); font-family: Arial; font-size: 12.8px; background-color: rgb(255, 255, 255);"><tbody><tr><td height="24" valign="top"><div align="justify">Certain items of carriage are categorized as "restricted items ". Conditions of carriage for these items change occasionally due to amendments made to existing laws or when new laws are implemented in countries of the SriLankan Airlines network. We encourage you to check this site frequently and contact us if you need any assistance.</div></td></tr></tbody></table>'
    ex_2='<table cellspacing="0" cellpadding="0" style="color: rgb(102, 102, 102); font-family: Arial; font-size: 12.8px; background-color: rgb(255, 255, 255);"><tbody><tr><td height="24" valign="top"><div align="justify">Certain items of carriage are categorized as "restricted items ". Conditions of carriage for these items change occasionally due to amendments made to existing laws or when new laws are implemented in countries of the SriLankan Airlines network. We encourage you to check this site frequently and contact us if you need any assistance.</div></td></tr></tbody></table>'
  constructor() { }

  ngOnInit(): void {
  }

}
