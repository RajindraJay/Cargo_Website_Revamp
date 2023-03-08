import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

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
      thumb_content:'<table class="MsoNormalTable" border="0" cellspacing="0" cellpadding="0" width="100%" style="width:100.0%;mso-cellspacing:0in;background:white;mso-yfti-tbllook:\n' +
        ' 1184;mso-padding-alt:0in 0in 0in 0in">\n' +
        ' <tbody><tr>\n' +
        '  <td width="100%" style="width:100.0%;padding:0in 0in 0in 0in">\n' +
        '  <table class="MsoNormalTable" border="0" cellspacing="0" cellpadding="0" align="right" width="100%" style="width:100.0%;mso-cellspacing:0in;mso-yfti-tbllook:1184;\n' +
        '   mso-table-lspace:2.25pt;mso-table-rspace:2.25pt;mso-table-anchor-vertical:\n' +
        '   paragraph;mso-table-anchor-horizontal:column;mso-table-left:right;\n' +
        '   mso-table-top:middle;mso-padding-alt:0in 0in 0in 0in">\n' +
        '   <tbody><tr>\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in"></td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.1.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">"<b>AGREED STOPPING PLACES</b>" means those\n' +
        '    places, except the place of departure and the place of destination, set out\n' +
        '    in the Air Waybill or shown in Carrier’s timetables as scheduled stopping\n' +
        '    places on the route on which the Cargo is being transported.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:2;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.2.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">"<b>AIRLINE DESIGNATOR CODE</b>" means the two\n' +
        '    or three characters which identify particular air carriers..<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:4;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.3.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>AUTHORISED AGENT</b>”, except when the context\n' +
        '    otherwise requires, means a Cargo sales agent who has been appointed by the\n' +
        '    Carrier to represent the Carrier in the sale of Cargo transportation by air\n' +
        '    on the Carrier’s services.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:6;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.4.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>AIR WAYBILL</b>” means any document, including any\n' +
        '    electronic document (which is non-negotiable) made out by or on behalf of\n' +
        '    the Shipper, which evidences the contract between the Shipper and Carrier\n' +
        '    of cargo.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:8;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.5.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>CARGO</b>” (which is equivalent to the term “Goods”)\n' +
        '    means anything carried or to be carried in an aircraft or by other means of\n' +
        '    transportation except mail, or baggage carried under a passenger ticket and\n' +
        '    baggage check, and includes any item moving under an Air Waybill or\n' +
        '    Shipment Record.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:10;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.6.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>CARRIAGE</b>” (which is equivalent to the term\n' +
        '    “transportation”) means the carriage of cargo by air or by any other means\n' +
        '    of transportation whether gratuitously or for reward.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:12;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.7.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>CARRIER</b>” includes the air carrier designated in\n' +
        '    the Air Waybill or the Shipment Record, and all carriers that carry or\n' +
        '    undertake to carry the Cargo or to perform any other services related to\n' +
        '    such Carriage.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:14;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.8.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>CHARGES COLLECT</b>” mean the charges entered on the\n' +
        '    Air Waybill or Shipment Record for collection from the Consignee against\n' +
        '    delivery of the Shipment.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:16;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" align="right" style="margin-bottom:0in;text-align:right;\n' +
        '    line-height:normal"><!--[if mso & !supportInlineShapes & supportFields]><span\n' +
        '    style=\'mso-element:field-begin;mso-field-lock:yes\'></span><span\n' +
        '    style=\'mso-spacerun:yes\'> </span>SHAPE <span\n' +
        '    style=\'mso-spacerun:yes\'> </span>\\* MERGEFORMAT <span style=\'mso-element:\n' +
        '    field-separator\'></span><![endif]--><!--[if gte vml 1]><v:rect id="Rectangle_x0020_1"\n' +
        '     o:spid="_x0000_s1026" style=\'width:10.75pt;height:10.75pt;visibility:visible;\n' +
        '     mso-wrap-style:square;mso-left-percent:-10001;mso-top-percent:-10001;\n' +
        '     mso-position-horizontal:absolute;mso-position-horizontal-relative:char;\n' +
        '     mso-position-vertical:absolute;mso-position-vertical-relative:line;\n' +
        '     mso-left-percent:-10001;mso-top-percent:-10001;v-text-anchor:top\'\n' +
        '     o:gfxdata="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\n' +
        'BQYAAAAABQAFAGcBAADXDAAAAAA=\n' +
        '" filled="f" stroked="f">\n' +
        '     <o:lock v:ext="edit" aspectratio="t"/>\n' +
        '     <w:wrap type="none"/>\n' +
        '     <w:anchorlock/>\n' +
        '    </v:rect><![endif]--><!--[if gte vml 1]><v:shapetype id="_x0000_t75"\n' +
        '     coordsize="21600,21600" o:spt="75" o:preferrelative="t" path="m@4@5l@4@11@9@11@9@5xe"\n' +
        '     filled="f" stroked="f">\n' +
        '     <v:stroke joinstyle="miter"/>\n' +
        '     <v:formulas>\n' +
        '      <v:f eqn="if lineDrawn pixelLineWidth 0"/>\n' +
        '      <v:f eqn="sum @0 1 0"/>\n' +
        '      <v:f eqn="sum 0 0 @1"/>\n' +
        '      <v:f eqn="prod @2 1 2"/>\n' +
        '      <v:f eqn="prod @3 21600 pixelWidth"/>\n' +
        '      <v:f eqn="prod @3 21600 pixelHeight"/>\n' +
        '      <v:f eqn="sum @0 0 1"/>\n' +
        '      <v:f eqn="prod @6 1 2"/>\n' +
        '      <v:f eqn="prod @7 21600 pixelWidth"/>\n' +
        '      <v:f eqn="sum @8 21600 0"/>\n' +
        '      <v:f eqn="prod @7 21600 pixelHeight"/>\n' +
        '      <v:f eqn="sum @10 21600 0"/>\n' +
        '     </v:formulas>\n' +
        '     <v:path o:extrusionok="f" gradientshapeok="t" o:connecttype="rect"/>\n' +
        '     <o:lock v:ext="edit" aspectratio="t"/>\n' +
        '    </v:shapetype><![endif]--><!--[if mso & !supportInlineShapes & supportFields]><v:shape\n' +
        '     id="_x0000_i1025" type="#_x0000_t75" style=\'width:10.75pt;height:10.75pt\'>\n' +
        '     <v:imagedata croptop="-65520f" cropbottom="65520f"/>\n' +
        '    </v:shape><span style=\'mso-element:field-end\'></span><![endif]--><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;"><a href="http://www.srilankancargo.com/aboutus/conditions.htm#top"><span style="color:#3366FF">&nbsp;Top</span></a><o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.9.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>CONDITIONS OF CARRIAGE</b>” mean these Conditions of\n' +
        '    Carriage for Cargo.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:18;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.10.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>CONSIGNEE</b>” means that entity (including but not\n' +
        '    limited to individuals and corporations) whose name appears on the Air\n' +
        '    Waybill or Shipment Record, as the party to whom the Shipment is to be\n' +
        '    delivered by Carrier.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:20;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">"<b>CONVENTION</b>" means whichever of the\n' +
        '    following instruments are applicable:<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:22;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.1.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">The Convention for the Unification of Certain Rules\n' +
        '    Relating to International Carriage by Air, signed at Warsaw, 12 October\n' +
        '    1929 (hereinafter referred to as the Warsaw Convention);<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:23;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:24;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.2.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">The Warsaw Convention as amended at The Hague on 28\n' +
        '    September 1955;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:25;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:26;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.3.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">The Warsaw Convention as amended by Additional Protocol\n' +
        '    No. 1 of Montreal (1975);<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:27;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:28;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.4.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">The Warsaw Convention as amended at The Hague and by\n' +
        '    Additional Protocol No. 2 of Montreal (1975);<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:29;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:30;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.5.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">The Warsaw Convention as amended at The Hague and by\n' +
        '    Additional Protocol No. 4 of Montreal (1975);<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:31;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:32;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.6.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">The Guadalajara Supplementary Convention (1961);<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:33;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt"></td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:34;height:4.5pt">\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td width="38" valign="top" style="width:28.5pt;padding:0in 0in 0in 0in;\n' +
        '    height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.11.7.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td width="424" valign="top" style="width:318.0pt;padding:0in 0in 0in 0in;\n' +
        '    height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">The Montreal Convention (1999).<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in"></td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.12.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>CUSTOMS CLEARANCE AGENT</b>” means a customs broker\n' +
        '    or other agent of the Consignee/ Shipper designated to perform customs\n' +
        '    clearance services.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:37;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.13.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">\'“<b>DAYS</b>” mean calendar days, including all seven\n' +
        '    days of the week; provided that for purposes of notification the day upon\n' +
        '    which the notice is despatched shall not be counted.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:39;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" align="right" style="margin-bottom:0in;text-align:right;\n' +
        '    line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;\n' +
        '    mso-fareast-font-family:&quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.14.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>DELIVERY SERVICE</b>” means the surface Carriage of\n' +
        '    inbound Shipments from the airport of destination to the address of the\n' +
        '    Consignee or that of his designated agent or to the custody of the\n' +
        '    appropriate government agency when required, including any incidental\n' +
        '    surface carriage between airports.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr style="mso-yfti-irow:41;height:4.5pt">\n' +
        '    <td colspan="3" valign="top" style="padding:0in 0in 0in 0in;height:4.5pt">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.15.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>PICK-UP SERVICE</b>” means the surface Carriage of\n' +
        '    outbound Shipments from the point of pick-up at the address of the Shipper\n' +
        '    or that of his designated agent to the airport of departure.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in"></td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.16.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>SHIPMENT</b>” (which is equivalent to the term\n' +
        '    “Consignment”) except as otherwise provided herein, means one or more\n' +
        '    packages, or pieces of Cargo accepted by Carrier from one Shipper at one\n' +
        '    address receipted for in one lot and under a single Air Waybill, for\n' +
        '    Carriage to one Consignee at one destination address.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in"></td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.17.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>SHIPMENT RECORD</b>” means any record of Carriage\n' +
        '    evidenced by means other than an Air Waybill.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td width="62" valign="top" style="width:46.5pt;padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in"></td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.18.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>SHIPPER</b>” (which is equivalent to the term\n' +
        '    “Consignor”) means the entity (including but not limited to individuals and\n' +
        '    corporations) whose name appears on the Air Waybill or Shipment Record, as\n' +
        '    the party contracting with Carrier for the Carriage of Cargo.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in"></td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">1.19.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">“<b>SPECIAL DRAWING RIGHTS</b>” are an international\n' +
        '    unit of account, defined by the International Monetary Fund, based upon the\n' +
        '    values of several leading currencies. The currency values of the Special\n' +
        '    Drawing Right fluctuate and are re-calculated each banking day. These\n' +
        '    values are known to most commercial bankers and are reported regularly in\n' +
        '    leading financial journals.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">&nbsp;<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in"></td>\n' +
        '   </tr>\n' +
        '   <tr>\n' +
        '    <td valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-top:1.5pt;margin-right:0in;margin-bottom:\n' +
        '    1.5pt;margin-left:0in;line-height:19.2pt"><span style="font-size:12.0pt;\n' +
        '    font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:&quot;Times New Roman&quot;">1.20.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '    <td colspan="2" valign="top" style="padding:0in 0in 0in 0in">\n' +
        '    <p class="MsoNormal" style="margin-bottom:0in;line-height:normal"><span style="font-size:12.0pt;font-family:&quot;Times New Roman&quot;,serif;mso-fareast-font-family:\n' +
        '    &quot;Times New Roman&quot;">"<b>TARIFFS</b>" means Carrier’s published\n' +
        '    rates, charges, tariffs and/or related conditions of carriage filed, where\n' +
        '    required, with the appropriate authorities.<o:p></o:p></span></p>\n' +
        '    </td>\n' +
        '   </tr>\n' +
        '  </tbody></table>\n' +
        '  </td>\n' +
        ' </tr>\n' +
        '</tbody></table><p>\n' +
        '\n' +
        '</p><p class="MsoNormal"><o:p>&nbsp;</o:p></p>',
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
  constructor(private contentServices: ContentServices) { }
  data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP010',
    CompoentList: ['COM063','COM064'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.conditionsBanner = JSON.parse(result[0].subComponent);
      this.cargoCenterTab_one = JSON.parse(result[1].subComponent);
    });
  }

}
