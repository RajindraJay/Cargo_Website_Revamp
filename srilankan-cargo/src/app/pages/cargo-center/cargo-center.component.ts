import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
import { Router } from '@angular/router';
import lgZoom from 'lightgallery/plugins/zoom';
@Component({
  selector: 'app-cargo-center',
  templateUrl: './cargo-center.component.html',
  styleUrls: ['./cargo-center.component.scss']
})
export class CargoCenterComponent implements OnInit {
/**-------light gallery settings----- */
settings = {
  counter: false,
  plugins: [lgZoom]
};

     /*-----Main Banner-----------*/
     cargoCenterBanner = [
      {
        id: '1',
        banner_heading: 'Cargo Center',
        banner_desc:'Our Cargo Centre which is conveniently located in the premises of the Bandaranaike International Airport with an impressive storage space of over 25,000 square meters has an unparalleled advantage of being strategically positioned in the Indian Ocean between the commercial centers of the East and West.',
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
          'assets/images/cargo-center/Exports.jpg'
        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_content:'<p>All items of cargo need to be delivered to the acceptance counter at Bandaranaike International Airport, SriLankan Cargo terminal 5, Katunayake for air transportation. SriLankan Airlines is the sole ground handling agent at BIA.</p>\n' +
          '  <p>Accepting and handling of any type of cargo is done by dedicated, trained and qualified SriLankan staff at BIA. We provide 24/7 services at SriLankan Cargo terminal.</p>\n' +
          '  <p>A shipment cannot be transported by air without being booked and only booked shipments are accepted for air transportation at the acceptance counter. The shipper/agent should ensure that all items of cargo should fulfil the below criteria.</p>\n' +
          '  \t<ul><li>Reservation – this could be done in advance through any carrier which operates to Colombo or via Colombo to other destinations. Mostly, the airlines’ sales teams make reservations, however this could be done online via the airlines’ websites as well.</li></ul>\n' +
          '\t<ul><li>Airway bill number - unique number is allocated for each shipment indicating shipper/consignee details and all other information.</li></ul>\n' +
          '\t<ul><li>Shipper/freight forwarder or his authorized agent is liable to declare following shipment details in the Acceptance Declaration Form (ADF) or e-AWB in order to deliver cargo to the acceptance counter. Shipper/freight forwarder or his authorized agent could tender the goods to the acceptance counter, provided that they comply with the regulatory and other requirements.</li></ul>\n' +
          '\n' +
          '\t\t<ul><li style="margin-left: 50px;">AWB number</li></ul>\n' +
          '\t\t<ul><li style="margin-left: 50px;">Shipper’s/agent’s name</li></ul>\n' +
          "\t\t<ul><li style='margin-left: 50px;'>Shipper’s/agent's contact number</li></ul>\n" +
          '\t\t<ul><li style="margin-left: 50px;">Number of pieces and weight</li></ul>\n' +
          '\t\t<ul><li style="margin-left: 50px;">Dimension and volume of the package/s</li></ul>\n' +
          '\t\t<ul><li style="margin-left: 50px;">Flight information (flight no/date, final destination, transfer point etc.)</li></ul>\n' +
          '\t\t<ul><li style="margin-left: 50px;">Declaration for non-dangerous goods</li></ul>\n' +
          '\t\t<ul><li style="margin-left: 50px;">Security declaration</li></ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Regulatory Approvals',
        thumb_images: [
          'assets/images/cargo-center/Regular-Approvals.jpg'
        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_content:'<p>Necessary approvals must be obtained from the relevant regulatory authorities before uplifting the shipment. Regulatory approvals for special cargo (depending on the nature of commodity) must be obtained from the state authorities listed below.</p>\n' +
          '\t<ul><li>Sri Lanka Customs - <a href="http://www.customs.gov.lk" target="_blank">http://www.customs.gov.lk</a></li></ul>\n' +
          '\t<ul><li>Animal Quarantine Department - <a href="http://www.daph.gov.lk" target="_blank">http://www.daph.gov.lk</a></li></ul>\n' +
          '\t<ul><li>Plant Quarantine Department - <a href="https://www.doa.gov.lk" target="_blank">https://www.doa.gov.lk</a></li></ul>\n' +
          '\t<ul><li>Atomic Energy Regulatory Council for Radioactive shipments - <a href="http://www.aerc.gov.lk" target="_blank">http://www.aerc.gov.lk</a></li></ul>\n' +
          '\t<ul><li>Civil Aviation Authority of Sri Lanka for class 1 Dangerous Goods, Weapons including Sport guns - <a href="http://www.caa.lk/" target="_blank">http://www.caa.lk/</a><a href="http://www.caa.lk/" target="_blank"></a></li></ul><br>\n' +
          '<p><b>Note:</b> The final authority is granted by Sri Lanka Customs for exportation of any cargo from Sri Lanka to other countries on any airline.</p>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Special Handling Cargo',
        thumb_images: [
          'assets/images/cargo-center/SpecialHandlingCargo.jpg'
        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_content:'<p>Special attention is paid when accepting, handling and storing the types of cargo listed below, in order to prevent damage, leakage, pilferage and or unlawful act/interference or theft.</p>\n' +
          '<ul><li>Dangerous Goods</li></ul>\n' +
          '\t<ul><li>Live animals</li></ul>\n' +
          '\t<ul><li>Valuable cargo</li></ul>\n' +
          '\t<ul><li>Time and temperature sensitive healthcare products</li></ul>\n' +
          '\t<ul><li>Perishable cargo</li></ul>\n' +
          '\t<ul><li>Human remains</li></ul>\n' +
          '\t<ul><li>Diplomatic mails</li></ul>\n' +
          '\t<ul><li>Outsized/heavy cargo</li></ul>\n' +
          '\t<ul><li>Live Human organs</li></ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'e-AWB',
        thumb_images: [
          'assets/images/cargo-center/e-AWB.jpg'
        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_content:'<p>A shipment could be tendered to SriLankan cargo acceptance counter under e-AWB process and shipper/agent must execute the AWB through the relevant airline website or common platform (service provider). </p>\n' +
          '<p>Accurate shipment information must be updated in the system before delivering it to the cargo terminal.</p>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Packing',
        thumb_images: [
          'assets/images/cargo-center/Packing.jpg'
        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_content:'<p>All items of cargo must be properly packed and labelled by the shipper/agent before delivering them to the acceptance counter. The types of cargo listed below must be packed appropriately in accordance with the regulations stipulated in the applicable IATA handling manuals</p>\n' +
          '\t<ul><li>Dangerous Goods Regulations - Only authorized agent could offer dangerous goods cargo for air transportation. Shipper/agent must have a license from Civil Aviation Authority of Sri Lanka to handle, pack and prepare documents in relation to Dangerous Goods.</li></ul>\n' +
          '\t<ul><li>Live Animal Regulations</li></ul>\n' +
          '\t<ul><li>Perishable Regulations</li></ul>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Acceptance Cut Off time',
        thumb_images: [
          'assets/images/cargo-center/AcceptanceCutOff.jpg'
        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_content:'<p>SriLankan Cargo maintains acceptance cut-off times based on commodities. The shipper/agent is liable to pay Delay Handling Charges (DHC) in the event of failing to handover cargo before the stipulated cutoff times.</p>\n' +
          '<table class="table table-bordered">\n' +
          '  <tbody>\n' +
          '    <tr>\n' +
          '      <td><br></td>\n' +
          '      <td style="text-align: center; "><b>Commodity</b></td>\n' +
          '      <td style="text-align: center; "><b>Cut off time</b></td></tr>\n' +
          '    <tr>\n' +
          '      <td>01</td>\n' +
          '      <td>General Cargo</td>\n' +
          '      <td>12hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>02</td>\n' +
          '      <td>Betel leaves / GOH / VAL Cargo</td>\n' +
          '      <td>06hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>03</td>\n' +
          '      <td>Perishable cargo except betel leaves</td>\n' +
          '      <td>05hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>04</td>\n' +
          '      <td>Tuna Fish / Edible Fish</td>\n' +
          '      <td>05hours - STD<br></td></tr>\n' +
          '    <tr>\n' +
          '      <td>05</td>\n' +
          '      <td>Live fish / sample shipment up to 50kg</td>\n' +
          '      <td>04hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>06</td>\n' +
          '      <td>*Courier materials / Newspapers</td>\n' +
          '      <td>03hours - STD</td></tr>\n' +
          '    <tr>\n' +
          '      <td>07</td>\n' +
          '      <td>Live animals / Diplomatic mail/Human Remains (HUM) &amp; Live Human Organs (LHO)</td>\n' +
          '      <td>02hours - STD</td></tr>\n' +
          '  </tbody>\n' +
          '</table>',
      },
      {
        id: '1',
        thumb_view_type:"",
        thumb_btn_redirect:"on",
        thumb_title: 'Charges',
        thumb_images: [
          'assets/images/cargo-center/TimeCharges.jpg'
        ],
        button_visibility:'',
        thumb_btn_one_label:'Book Now',
        thumb_btn_one_resources:'',
        thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
        thumb_btn_two_label:'Request Quote',
        thumb_btn_two_resources:'',
        thumb_btn_two_redirectLink:'/products/request-quote',
        thumb_btn_two_icon:'',
        thumb_content:'<ul><li><b>Delay Handling Charges (DHC)</b> - Rs.8.00 per kg (chargeable weight)</li></ul>\n' +
          '<ul><li><b>Express Handling Charges (EHS)</b> - 15% of the weight charge applicable only courier shipments.</li></ul>\n' +
          '<ul><li><b>Security Screening Charges</b> - Any commodity of shipment shall be checked (screened) by SriLankan Security before uplifting on any aircraft to any destination from BIA. Applicable charges are levied at acceptance based on commodity type.</li></ul>',
      }
    ]


    // Cargo Center Tabs Section Two



  cargoCenterTab_two=[
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Imports',
      pdf_visibility:"d-none",
      thumb_images: [
        'assets/images/cargo-center/Imports.jpg'
      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'/products/request-quote',
      thumb_btn_two_icon:'',
      thumb_content:'<p style="text-align: justify; ">All inbound consignments arriving from other countries to Sri Lanka could be cleared from Cargo Delivery section, Cargo Terminal - 4 at BIA except unaccompanied personnel baggage. Consignee (recipient) or his authorized agent could clear the relevant items of cargo from cargo delivery section, provided that they comply with the mandatory requirement including regulatory authority approval.</p>\n' +
        '<p style="text-align: justify; ">Below government authorities are responsible for granting clearance for goods from cargo delivery section depending on the nature of the commodity.</p>\n' +
        '<div><br></div>\n' +
        '\t<ul><li>Sri Lanka Customs</li></ul>\n' +
        '\t<ul><li>Animal Quarantine Department</li></ul>\n' +
        '\t<ul><li>Plant Quarantine Department</li></ul>\n' +
        '\t<ul><li>Civil Aviation Authority of Sri Lanka</li></ul>\n' +
        '\t<ul><li>Atomic Energy Department</li></ul>\n' +
        '\t<ul><li>Health Department</li></ul>\n' +
        '\n' +
        '<p><br></p>\n' +
        '\n' +
        '<p>Item which could be cleared from delivery counter at BIA.</p>\n' +
        '<div><br></div>\n' +
        '\t<ul><li>General cargo</li></ul>\n' +
        '\t<ul><li>Perishable cargo</li></ul>\n' +
        '\t<ul><li>Valuable cargo</li></ul>\n' +
        '\t<ul><li>Pharmaceuticals</li></ul>\n' +
        '\t<ul><li>Vulnerable cargo</li></ul>\n' +
        '\t<ul><li>Special handling cargo – dangerous goods, human remains, live animals etc.</li></ul>\n' +
        '\t<ul><li>Unaccompanied personal baggage - personal items cannot be cleared through the cargo terminal at BIA and such items of cargo is transferred to Custom bonded warehouses. Notification is sent to consignee by the relevant airline once the cargo arrives in Sri Lanka. Only personal items could be cleared through the bonded warehouses. Consignee must report to the baggage clearing warehouses with the required documents and obtain their cargo upon making payment of applicable charges.</li></ul>\n',
    },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Required Documents',
      pdf_visibility:"d-none",
      thumb_images: [
        'assets/images/cargo-center/RequiredDocuments.jpg'
      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'/products/request-quote',
      thumb_btn_two_icon:'',
      thumb_content:'<ul><li>Original Airway bill</li></ul>\n' +
        '<ul><li>Freight Arrival Notice issued by SriLankan cargo</li></ul>\n' +
        '<ul><li>Bank endorsement when consignment addressed to the Bank</li></ul>\n' +
        '<ul><li>Invoice</li></ul>\n' +
        '<ul><li>Packing list</li></ul>\n' +
        '<ul><li>Any regulatory approvals-import permit etc.</li></ul>',
    },
    // {
    //   id: '1',
    //   thumb_view_type:"",
    //   thumb_btn_redirect:"on",
    //   thumb_title: 'Contact Details',
    //   pdf_visibility:"d-none",
    //   thumb_images: [
    //     'assets/images/cargo-center/ContactDetails.jpg'
    //   ],
    //   button_visibility:'',
    //   thumb_btn_one_label:'Book Now',
    //   thumb_btn_one_resources:'',
    //   thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
    //   thumb_btn_two_label:'Request Quote',
    //   thumb_btn_two_resources:'',
    //   thumb_btn_two_redirectLink:'/products/request-quote',
    //   thumb_btn_two_icon:'',
    //   thumb_content:'<h4><b>Customer Support Unit (CSU)</b></h4>\n' +
    //     '\n' +
    //     '<p>SriLankan Cargo Customer support Unit is operational 24/7 and any information related to outbound or inbound shipment could be obtained through below contact numbers.</p>\n' +
    //     '\t<p style="margin-left: 50px;">Tel: 0094 19733 3222/2328/2329</p>\n' +
    //     '\t<p style="margin-left: 50px;">e-mail:&nbsp;<a href="mailto:customersupportunit@srilankan.com">customersupportunit@srilankan.com</a></p>\n' +
    //     '<p><br></p>\n' +
    //     '\n' +
    //     '<h4><b>Other Important Contacts</b></h4>\n' +
    //     '\n' +
    //     '<table class="table table-bordered">\n' +
    //     '  <tbody>\n' +
    //     '    <tr><td style="text-align: center; "><b>Section</b></td>\n' +
    //     '      <td style="text-align: center; "><b>Telex/Phone/Fax/e-mail</b></td>\n' +
    //     '    </tr>\n' +
    //     '    <tr><td>Capacity Control</td>\n' +
    //     '      <td><p>SITA HDQFCUL</p><p>E mail<a href="capcon@srilankan.com">capcon@srilankan.com</a></p></td>\n' +
    //     '    </tr>\n' +
    //     '    <tr><td>Bag It</td>\n' +
    //     '      <td><p>TEL 0094 1 9733 3255</p>\n' +
    //     '        <p>MOB 0094 71 021 3255</p>\n' +
    //     '        <p>E mail <a href="hashir.mohamed@srilankan.com"><u>hashir.mohamed@srilankan.com</u></a></p></td>\n' +
    //     '    </tr>\n' +
    //     '    <tr><td>Cargo Manager Admin &amp; Loigstics</td>\n' +
    //     '      \t<td><p>SITA CMBDGUL</p>\n' +
    //     '        <p>TEL 0094 1 9733 3269</p>\n' +
    //     '        <p>MOB 0094 71 021 3269</p>\n' +
    //     '        <p>FAX 0094 1 9733 5268</p>\n' +
    //     '        <p>E mail <a href="thusharaw@srilankan.com"><u>thusharaw@srilankan.com</u></a></p></td>\n' +
    //     '    </tr>\n' +
    //     '    <tr>\n' +
    //     '      <td>Manager Cargo Operations</td>\n' +
    //     '      <td><p>TEL 0094 1 9733 2451</p>\n' +
    //     '        <p>MOB 0094 71 021 2451</p>\n' +
    //     '        <p>FAX 0094 1 9733 5275</p>\n' +
    //     '        <p>E mail <a href="shehan@srilankan.com">shehan@srilankan.com</a></p></td></tr>\n' +
    //     '    <tr><td>Duty Airport Manager (24 Hours)</td>\n' +
    //     '      <td><p>TEL 0094 1 9733 2449</p>\n' +
    //     '        <p>MOB 0094 71 021 2449<br></p>\n' +
    //     '        <p>FAX 0094 1 9733 5267<br></p>\n' +
    //     '        <p>E mail <a href="dmcargo@srilankan.com">dmcargo@srilankan.com</a></p></td></tr>\n' +
    //     '    <tr><td>Dangerous Goods Unit (24 Hours)</td>\n' +
    //     '      <td><p>SITA CMBDGUL</p>\n' +
    //     '        <p>TEL 0094 1 9733 2455</p>\n' +
    //     '        <p>MOB 0094 71 021 2455</p>\n' +
    //     '        <p>FAX 0094 1 9733 5288</p>\n' +
    //     '        <p>E mail <a href="cargodg@srilankan.com">cargodg@srilankan.com</a></p></td></tr>\n' +
    //     '    <tr><td>Cargo Manager Standards &amp; Procedures</td>\n' +
    //     '      <td><p>TEL 0094 1 9733 2442</p>\n' +
    //     '        <p>MOB 0094 71 021 2442</p>\n' +
    //     '        <p>FAX 0094 1 9733 5268</p>\n' +
    //     '        <p>E mail <a href="arewatteu@srilankan.com">arewatteu@srilankan.com</a></p></td></tr>\n' +
    //     '    <tr><td>Cargo Manager-Overseas Operations (SriLankan Airlines)</td>\n' +
    //     '      <td><p>TEL 0094 1 9733 2466</p>\n' +
    //     '        <p>MOB 0094 71 021 2466</p>\n' +
    //     '        <p>FAX 0094 1 9733 5268</p>\n' +
    //     '        <p>E mail <a href="sujithw@srilankan.com">sujithw@srilankan.com</a></p></td></tr>\n' +
    //     '    <tr><td>Cargo Tracing (Irregularity Handling) 0800-1630hrs - only week days</td>\n' +
    //     '      <td><p>SITA CMBFLUL</p>\n' +
    //     '        <p>TEL 00 94 1 9733 2458</p>\n' +
    //     '        <p>MOB 0094710212462</p>\n' +
    //     '        <p>FAX 00 94 1 9733 5267</p>\n' +
    //     '        <p>E mail <a href="cgotrace@srilankan.com">cgotrace@srilankan.com</a></p></td></tr>\n' +
    //     '    <tr><td>Customer Support Unit (24 hours)</td>\n' +
    //     '      <td><p>TEL 0094 1 9733 3222</p>\n' +
    //     '        <p>FAX 0094 1 9733 5268</p>\n' +
    //     '        <p>E mail <a href="customersupportunit@srilankan.com">customersupportunit@srilankan.com</a></p></td>\n' +
    //     '    </tr>\n' +
    //     '  </tbody>\n' +
    //     '</table>',
    // },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Warehouse Charges',
      pdf_visibility:"",
      pdf_link:"/assets/pdf/cargo-center/WH-CHARGES-STRUCTURE.pdf",
      thumb_images: [
        'assets/images/cargo-center/WarehouseCharges.jpg'
      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'/products/request-quote',
      thumb_btn_two_icon:'',
      thumb_content:'<br><br><h4><b>Delivery timing of special cargo</b></h4>\n' +
        '<br>\n' +
        '\n' +
        '<table style="color:#7E7E7E !important" class="table table-bordered">\n' +
        '  <tbody>\n' +
        '    <tr><td style="text-align: center; "><b>Type of commodity</b></td>\n' +
        '      <td style="text-align: center; "><b>Documents to be ready (ATA+mnts)</b></td>\n' +
        '      <td style="text-align: center; "><b>Cargo to be kept/stored at relevant locations (ATA+mnts)</b></td>\n' +
        '      <td style="text-align: center; "><b>Ready for Delivery (ATA+mnts)</b></td></tr>\n' +
        '    <tr><td>Live animals (AVI)</td>\n' +
        '      <td>45</td>\n' +
        '      <td>45</td>\n' +
        '      <td>45</td></tr>\n' +
        '    <tr><td>Live chicks (AVI)</td>\n' +
        '      <td>45</td>\n' +
        '      <td>45</td>\n' +
        '      <td>45</td></tr>\n' +
        '    <tr><td>Live fish (AVI)</td>\n' +
        '      <td>60</td>\n' +
        '      <td>90</td>\n' +
        '      <td>90</td></tr>\n' +
        '    <tr><td>Urgent aircraft spares (AOG)</td>\n' +
        '      <td>45</td>\n' +
        '      <td>60</td>\n' +
        '      <td>60</td></tr>\n' +
        '    <tr><td>Human remains (HUM)</td>\n' +
        '      <td>60</td>\n' +
        '      <td>60</td>\n' +
        '      <td>60</td></tr>\n' +
        '    <tr><td>Valuable cargo (VAL)</td>\n' +
        '      <td>60</td>\n' +
        '      <td>45</td>\n' +
        '      <td>120</td></tr>\n' +
        '    <tr><td>Perishable cargo</td>\n' +
        '      <td>60</td>\n' +
        '      <td>90</td>\n' +
        '      <td>90</td></tr>\n' +
        '    <tr><td>Temperature-controlled cargo</td>\n' +
        '      <td>45</td>\n' +
        '      <td>90</td>\n' +
        '      <td>90</td></tr>\n' +
        '    <tr><td>Courier</td>\n' +
        '      <td>60</td>\n' +
        '      <td>120</td>\n' +
        '      <td>120</td></tr>\n' +
        '    <tr><td>Security items</td>\n' +
        '      <td>60</td>\n' +
        '      <td>60</td>\n' +
        '      <td>120</td></tr>\n' +
        '    <tr><td>General cargo (GEN)</td>\n' +
        '      <td>360</td>\n' +
        '      <td>360</td>\n' +
        '      <td>360</td></tr>\n' +
        '  </tbody>\n' +
        '</table>',
    },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Transfer / Transit Cargo',
      pdf_visibility:"d-none",
      thumb_images: [
        'assets/images/cargo-center/TransferTransitCargo.jpg'
      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'/products/request-quote',
      thumb_btn_two_icon:'',
      thumb_content:'<p style="text-align: justify; ">SriLankan Cargo handles all transit cargo which arrives from other countries/stations to be sent to various destinations via Colombo. Transferring of all commodities of cargo including Quick Ramp transfers (QRT within one hour) and transhipments which are connecting within three hours or more via Colombo to other destinations are handled as follows.</p>\n' +
        '\n' +
        '<table class="table table-bordered">\n' +
        '    <tbody>\n' +
        '      <tr><td style="text-align: center; "><b>Transfer category</b></td>\n' +
        '      \t<td style="text-align: center; "><b>Loading status</b></td>\n' +
        '      \t<td style="text-align: center; "><b>Connecting time</b></td></tr>\n' +
        '      <tr><td>Quick Ramp Transfer</td>\n' +
        '      \t<td>Through unit</td>\n' +
        '      \t<td>Minimum one hour from Scheduled Time of Departure (Departure Minus one hour)<br></td></tr>\n' +
        '      <tr><td>Immediate connections</td>\n' +
        '    \t<td>Mix loaded</td>\n' +
        '    \t<td>Minimum three hours from Scheduled Time of Departure (Departure Minus three hours)</td></tr>\n' +
        '      <tr><td>Other transfers</td>\n' +
        '      \t<td>Through/loose</td>\n' +
        '      \t<td>As per the reservation/loading instructions</td></tr>\n' +
        '  </tbody>\n' +
        '</table>',
    },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Cargo Claim Procedure',
      pdf_visibility:"d-none",
      thumb_images: [
        'assets/images/cargo-center/CargoClaimProcedure.jpg'
      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'/products/request-quote',
      thumb_btn_two_icon:'',
      thumb_content:'<p>Financial compensation being asked by a customer for mishandling that occurred during contract of carriage resulting in delay, damage and /or loss to the items carried as given on the AWB.</p>\n' +
        '<p>The liability of the carrier in respect of loss of, damage or delay to cargo, the applicable convention (Montreal or Warsaw) may be applied.</p><br>\n' +
        '<p><b>Following documents must be forwarded to Senior Manager Cargo Revenue Management to process SriLankan cargo related claims by the claimant</b>.</p>\n' +
        '\t<ul><li>Claim letter.</li></ul>\n' +
        '\t<ul><li>Copy of the AWB.</li></ul>\n' +
        '\t<ul><li>Invoice copies relevant to cargo</li></ul>\n' +
        '\t<ul><li>Copy of packing list.</li></ul>\n' +
        '\t<ul><li>Handling agents report attesting loss, damage or pilferage.</li></ul><p><br></p>\n' +
        '\n' +
        '<p style="margin-left: 25px;"><b>Manager Cargo Revenue Management</b></p>\n' +
        '<p style="margin-left: 25px;"><b>SriLankan Airlines - Regional building,</b></p>\n' +
        '<p style="margin-left: 25px;"><b>No 10 Sir Baron Jayathilaka Mawatha,</b></p>\n' +
        '<p style="margin-left: 25px;"><b>Colombo 01.</b></p>\n' +
        '<br>\n' +
        '<p style="margin-left: 25px;"><span style="text-align: center;">TEL 0094 19733 3206</span></p>\n' +
        '<p style="margin-left: 25px;">MOB 0094 71 021 1545</p>\n' +
        '<p style="margin-left: 25px;"><span style="text-align: center;">FAX 0094 19733 53130</span></p>\n' +
        '<p style="margin-left: 25px;"><span style="text-align: center;">Email </span><a href="athulads@srilankan.com">athulads@srilankan.com&nbsp;</a></p>',
    },
    {
      id: '1',
      thumb_view_type:"",
      thumb_btn_redirect:"on",
      thumb_title: 'Online Payments',
      pdf_visibility:"d-none",
      thumb_images: [
        'assets/images/cargo-center/OnlinePayments.jpg'
      ],
      button_visibility:'',
      thumb_btn_one_label:'Book Now',
      thumb_btn_one_resources:'',
      thumb_btn_one_redirectLink:'http://www.srilankanskychain.aero/skychain/app?service=page/nwp:Login',
      thumb_btn_two_label:'Request Quote',
      thumb_btn_two_resources:'',
      thumb_btn_two_redirectLink:'/products/request-quote',
      thumb_btn_two_icon:'',
      thumb_content:'<p>It is our pleasure to inform you that the facilities have been made to pay Import warehouse charges through online for your convenience.</p>\n' +
        '<table class="table table-bordered">\n' +
        '  <tbody>\n' +
        '    <tr><td style="text-align: center; "><b>Bank Name</b></td>\n' +
        '      <td style="text-align: center; "><b>Account Name</b></td>\n' +
        '      <td style="text-align: center; "><b>Account No</b></td>\n' +
        '      <td style="text-align: center; "><b>Branch</b></td></tr>\n' +
        '    <tr><td>Bank of Ceylon</td>\n' +
        '      <td>SriLankan Airlines</td>\n' +
        '      <td>1865451</td>\n' +
        '      <td>IPZ Branch Katunayake</td></tr>\n' +
        '  </tbody>\n' +
        '</table>\n' +
        '<br><p>Please follow below steps</p>\n' +
        '<ol><li>Customer need to obtain a reference number (Eg: Delivery Slip Number) and mentioned the relevant reference number/Airway Bill &amp; House Air waybill number when completing the online transfer.</li>\n' +
        '  <ol><br>\n' +
        '  <p><span style="font-weight: 700;">This is for our easy verification of online payments against the issued receipts.</span></p>\n' +
        '  <p style="margin-left: 25px;">Example - Under Description/Remarks</p>\n' +
        '  <p style="margin-left: 25px;">Direct shipment</p>\n' +
        '  <p style="margin-left: 25px;">60349452760 (11 digit Master Airway bill number without any space)</p>\n' +
        '  <p style="margin-left: 25px;">Consolidated Shipments</p>\n' +
        '  <p style="margin-left: 25px;">60349452771H1234 (Master Airway bill number followed by the letter H and last four digits of the House Airway bill number without any space)</p>\n' +
        '  <p style="margin-left: 25px;">AWB 603-12341234 &amp; HAWB AB12BC126789</p><p style="margin-left: 25px;"><br></p></ol>\n' +
        '  \n' +
        '  <li>Customer must use Real Time payment option for on time update in banking portal.</li><br>\n' +
        '  <li>Customer should forward the online transfer advice (e- mail) to Customer Support Unit (CSU).</li></ol><br>\n' +
        '\n' +
        '<h5 style="text-align: left;"><b>Srilankan Cargo mobile app is now available to download in your smart phone using QR code displayed in our webpage. Srilankan Cargo mobile app, can be downloaded through App Store &amp; Google Play Store as well.</b></h5>\n' +
        '<p style="text-align: left;">Please use our mobile app and now you will be able to check your flight schedule, flight status, loadability and get the storage and other chargers before using the e-payment.</p>\n' +
        '<p style="text-align: left;">Ex. 100kg of Temperature sensitive cargo arrived on 19th Jul 2021</p>',
    },

  ]


  pdfView=false;
  activePdfFile=this.cargoCenterTab_two[0]

  onTabChange(event: any) {
    setTimeout(() => {
      if(this.activePdfFile!=this.cargoCenterTab_two[event.index]){
        this.activePdfFile = this.cargoCenterTab_two[event.index];
      }

    }, 50); // Change this delay to a value that works for your use case
  }

  constructor(private contentServices: ContentServices,config: NgbModalConfig,private router:Router) {
    pdfDefaultOptions.assetsFolder = 'assets/ng-pdf-config';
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

      this.cargoCenterTab_one.forEach(ele => {
        ele.thumb_images=ele.thumb_images.toString().split(',')
      });

      this.cargoCenterTab_two.forEach(ele => {
        ele.thumb_images=ele.thumb_images.toString().split(',')
      });
      //this.cargoCenterTab_one.forEach(ele => {
       // ele.thumb_images=ele.thumb_images.toString().split(',')
      //});
    });
    console.log(this.cargoCenterTab_one)
    setTimeout(() => this.pdfView = true, 10);
  }




  redirectTo(url:string,optionName:string){
   
    if(url.includes("http")){
      window.open(url,"_blank")
    }else{
      console.log(optionName)
      localStorage.setItem('option',optionName);
      this.router.navigate([url])
    }
  }

}
