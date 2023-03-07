import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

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
        banner_heading: 'Facilities Offline',
        banner_desc:
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.<br></p>',
        banner_image: 'assets/images/facilities/product-banner.jpg',
      },
    ];

    /**----airport facilities---- */
    airportFacilities=[
      {
        id:'1',
        icon_type:'fas fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space Offline',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fas fa-snowflake fa-2x',
        facilitiy_title:'Cold Storage',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fas fa-paw fa-2x',
        facilitiy_title:'Animal Holding Room',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fas fa-radiation fa-2x',
        facilitiy_title:'Radio Active Room',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'far fa-gem fa-2x',
        facilitiy_title:'Valuable Cargo Storage',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'far fa-lightbulb fa-2x',
        facilitiy_title:'Vulnerable Cargo Storage',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;2500 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;900 SQ M</p>'
      }
    ]

    /**--------facilities related contact numbers----- */
    facilitiesContact=[
      {
        id:"1",
        label:"Customer Support Unit ( 24 Hrs Operation)",
        tel:['019733 3222'],
        tel_visibility:'',
        fax:['019733 5268'],
        fax_visibility:'',
        email:['customersupportunit@srilankan.com'],
        email_visibility:'',
        web:[''],
        web_visibility:'d-none',
      },
      {
        id:"1",
        label:"Dangerous Goods Handling Unit",
        tel:['019733 2455'],
        tel_visibility:'',
        fax:['019733 5268'],
        fax_visibility:'',
        email:['cargodg@srilankan.com'],
        email_visibility:'',
        web:[''],
        web_visibility:'d-none',
      },
      {
        id:"1",
        label:"Dept. of Agriculture of Srilanka",
        tel:['019733 3222'],
        tel_visibility:'',
        fax:['+94(0) 112252812','+94(0) 112253150'],
        fax_visibility:'',
        email:['slcdgc@slt.lk'],
        email_visibility:'',
        web:['www.daph.gov.lk'],
        web_visibility:'',
      },
      {
        id:"1",
        label:"Dept. of Animal production & Health Of Srilanka",
        tel:['019733 3222'],
        tel_visibility:'',
        fax:['+94(0) 112252812','+94(0) 112253150'],
        fax_visibility:'',
        email:['slcdgc@slt.lk'],
        email_visibility:'',
        web:['www.daph.gov.lk'],
        web_visibility:'',
      },
      
    ]

      /*------API Page Data----*/
    data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP018',
    CompoentList: ['COM056','COM057','COM059'],
    LanguageCode: 'CLG001',
  };


  constructor(private contentService: ContentServices) { }

  ngOnInit(): void {
    this.contentService.getAllComponents(this.data).subscribe((result) => {
      this.facilitiesBanner = JSON.parse(result[0].subComponent);
      this.airportFacilities = JSON.parse(result[1].subComponent);
      this.facilitiesContact= JSON.parse(result[2].subComponent);
      this.facilitiesContact.forEach(ele=>{
        ele.tel=ele.tel.toString().split(',');
        ele.fax=ele.fax.toString().split(',');
        ele.email=ele.email.toString().split(',');
        ele.web=ele.web.toString().split(',');
      });
      // this.recentNewsHighlights=JSON.parse(result[3].subComponent);
      // this.environmentSiteData= JSON.parse(result[4].subComponent);
    });
  }

}
