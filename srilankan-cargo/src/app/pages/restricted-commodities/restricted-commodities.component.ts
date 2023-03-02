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
    restricted_content='<p>1. What items are not accepted by SriLankan Cargo?</p><p><span style="white-space:pre">	</span>- Any endangered species.</p><p><span style="white-space:pre">	</span>-Crocodile skin products (bags, shoes, etc ...).</p><p><span style="white-space:pre">	</span>-Antiques (export only).</p><p><span style="white-space:pre">	</span>-Shark Fins.</p><p><span style="white-space:pre">	</span>-Hunting trophies.</p><p>2.&nbsp; Do I need to obtain prior approval for the shipment of live animals?</p><p><br></p><p>Live Animals will not be accepted without the approval from the Department of Animal Health (Sri Lanka). The shipper is requested to produce the permit obtained from the said Department before making&nbsp; reservations.</p><p>For approval please contact the Department of Animal Health, Sri Lanka on Telefax: 0094 1 2448683 or visit their website www.daph.gov.lk</p><p><br></p><p>3.&nbsp; Do you airfreight live animals on all your aircrafts?</p><p>No live animals are air freighted on the SriLankan Airlines A320 aircraft until further notice.</p><p><br></p><p>4.&nbsp; What items need prior approval for carriage</p><p>&nbsp; &nbsp; &nbsp; &nbsp;01)&nbsp; &nbsp; &nbsp;Any single item weighing over 150 Kilograms</p><p>&nbsp; &nbsp; &nbsp; &nbsp;02)&nbsp; &nbsp; &nbsp;All valuables</p><p>&nbsp; &nbsp; &nbsp; &nbsp;03)&nbsp; &nbsp; &nbsp;Live animals</p><p>&nbsp; &nbsp; &nbsp; &nbsp;04)&nbsp; &nbsp; &nbsp;Dry ice</p><p>&nbsp; &nbsp; &nbsp; &nbsp;05)&nbsp; &nbsp; &nbsp;Radioactive materials</p><p>&nbsp; &nbsp; &nbsp; &nbsp;06)&nbsp; &nbsp; &nbsp;Dangerous Goods</p><p>&nbsp; &nbsp; &nbsp; &nbsp;07)&nbsp; &nbsp; &nbsp;Firearms/weapons including sport weapons</p><p>&nbsp; &nbsp; &nbsp; &nbsp;08)&nbsp; &nbsp; &nbsp;Human Remain</p>';

  constructor() { }

  ngOnInit(): void {
  }

}
