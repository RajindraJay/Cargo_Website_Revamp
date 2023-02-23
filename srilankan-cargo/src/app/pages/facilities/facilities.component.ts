import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-facilities',
  templateUrl: './facilities.component.html',
  styleUrls: ['./facilities.component.scss']
})
export class FacilitiesComponent implements OnInit {
    /*-----Main Banner-----------*/
    facilitiesBanner = [
      {
        id: '1',
        banner_heading: 'Facilities',
        banner_desc:
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.<br></p>',
        banner_image: 'assets/images/facilities/product-banner.jpg',
      },
    ];

    /**----airport facilities---- */
    airportFacilities=[
      {
        id:'1',
        icon_type:'fa-solid fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fa-solid fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fa-solid fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fa-solid fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fa-solid fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fa-solid fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      }
    ]

    /**--------facilities related contact nubers----- */
    facilitiesContact=[
      {
        id:"1",
        label:"Customer Support Unit ( 24 Hrs Operation)",
        tel:['019733 3222'],
        fax:['+94(0) 112252812','+94(0) 112253150'],
        email:['slcdgc@slt.lk'],
        web:['www.daph.gov.lk']
      },
      {
        id:"2",
        label:"Dangerous Goods Handling Unit",
        tel:['019733 3222'],
        fax:['+94(0) 112252812','+94(0) 112253150'],
        email:['slcdgc@slt.lk'],
        web:['www.daph.gov.lk']
      },
      {
        id:"3",
        label:"Department of Agriculture of Srilanka",
        tel:['019733 3222'],
        fax:['+94(0) 112252812','+94(0) 112253150'],
        email:['slcdgc@slt.lk'],
        web:['www.daph.gov.lk']
      },
      {
        id:"4",
        label:"Department of Animal production & Health Of Srilanka",
        tel:['019733 3222'],
        fax:['+94(0) 112252812','+94(0) 112253150'],
        email:['slcdgc@slt.lk'],
        web:['www.daph.gov.lk']
      }
    ]


  constructor() { }

  ngOnInit(): void {
  }

}
