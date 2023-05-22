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
        banner_heading: 'Facilities',
        banner_desc:
          'Our fully-equipped flagship facility at the Bandaranaike International Airport is capable of handling all types of cargo, with extensive facilities and equipment to meet any requirement. ',
        banner_image: 'assets/images/facilities/product-banner.jpg',
      },
    ];


    /*-----airport information---------*/
  airportInformation=[
    {
      iataArea:"3",
      capital:"Colombo",
      localTime:"GMT +5.30",
      country_code:"+94",
      localCurrency:"Sri Lankan Rupee (LKR)"
    }

  ]
    /**----airport facilities---- */
    airportFacilities=[
      {
        id:'1',
        icon_type:'fas fa-warehouse fa-2x',
        facilitiy_title:'Warehouse Space',
        facility_desc:'<p>Imports Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 10800 SQ M</p><p>Export Terminal&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 9000 SQ M</p><p>Surrounding Area&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;25000 SQ M</p><p>ULD Yard&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;9000 SQ M</p>'
      },
      {
        id:'1',
        icon_type:'fas fa-snowflake fa-2x',
        facilitiy_title:'Cold Storage',
        facility_desc:'<table class="table table-bordered"><tbody><tr><td><br></td><td><b>Space</b><br></td><td><b>Temperature</b><br></td></tr><tr><td><font color="#085294"><b>Unitized Cargo</b></font><br></td><td>4 PMCs at a Time<br></td><td>0 to – (20) C<br></td></tr><tr><td><br></td><td>2 PMCs at a Time<br></td><td>+2 to +8 C<br></td></tr><tr><td><br></td><td>6 PMCs at a Time<span style="white-space:pre">\t</span><br></td><td>+2 to +8 C<br></td></tr><tr><td><br></td><td><br></td><td><br></td></tr><tr><td><font color="#085294"><b>Loose Cargo</b></font></td><td>90 CBM</td><td>+2 to +8C<br></td></tr><tr><td><br></td><td>96 CBM<br></td><td>+2 to +8C<br></td></tr><tr><td><br></td><td>280 CBM<br></td><td>+15 to +25C<br></td></tr></tbody></table><p><br></p>'
      },
      {
        id:'1',
        icon_type:'fas fa-paw fa-2x',
        facilitiy_title:'Animal Holding Room',
        facility_desc:'<p>Space&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 800 SQ M</p></p>'
      },
      {
        id:'1',
        icon_type:'fas fa-radiation fa-2x',
        facilitiy_title:'Radio Active Room',
        facility_desc:'<p>Space&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; 60 CB M</p>'
      },
      {
        id:'1',
        icon_type:'far fa-gem fa-2x',
        facilitiy_title:'Valuable Cargo Storage',
        facility_desc:'<p>Vaults at Imports & Exports Terminal</p>'
      },  
      {
        id:'1',
        icon_type:'far fa-lightbulb fa-2x',
        facilitiy_title:'Vulnerable Cargo Storage',
        facility_desc:'<p>Various Equipment for loading / Unloading</p><table class="table table-bordered"><tbody><tr><td><font color="#000000" style="">Weighting Facility</font></td><td>Maximum 15000 Kg</td></tr><tr><td>X\'Ray Facility</td><td><br></td></tr><tr><td>CCTV Coverage</td><td><br></td></tr></tbody></table><p><br></p>'
      }
    ]

    /**--------facilities related contact numbers----- */
    facilitiesContact=[
      {
        id:"1",
        label:"Customer Support Unit (24 Hrs Operation)",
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
        label:"Sri Lanka Customs",
        tel:['+94(0) 112252812','(DC Cargo 0800-1700HRS)','','+94(0) 112253150','(24HRS Operation)'],
        tel_visibility:'',
        fax:['+94(0) 112252812'],
        fax_visibility:'',
        email:['slcdgc@slt.lk'],
        email_visibility:'',
        web:['https://www.customs.gov.lk'],
        web_visibility:'',
      },
      {
        id:"1",
        label:"Dept. Of Agriculture Of Sri Lanka",
        tel:['+94(0) 112252575'],
        tel_visibility:'',
        fax:['+94(0) 112252575'],
        fax_visibility:'',
        email:['npqs@doa.gov.lk'],
        email_visibility:'',
        web:['http://www.agridept.gov.lk'],
        web_visibility:'',
      },
      {
        id:"1",
        label:"Dept. Of Animal Production & Health Of Sri Lanka",
        tel:['+94(0) 11 2263958'],
        tel_visibility:'',
        fax:['011 2253430','+94(0) 812388189 / 812388462','(Peradeniya)','','+94(0) 812389342 / 812388619'],
        fax_visibility:'',
        email:[''],
        email_visibility:'d-none',
        web:['http://www.daph.gov.lk'],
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
    });
  }

}
