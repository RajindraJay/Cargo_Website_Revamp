import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDatepicker } from '@angular/material/datepicker';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
declare let $: any;


export const MY_FORMATS = {
  parse: {
    dateInput: 'YYYY',
  },
  display: {
    dateInput: 'YYYY',
    monthYearLabel: 'YYYY',
    monthYearA11yLabel: 'YYYY',
  },
};
@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})

export class StatisticsComponent implements OnInit {
  @ViewChild('picker', { static: false })
    private picker!: MatDatepicker<Date>;  
    selectYear:any
    chosenYearHandler(ev:any, input:any){
      let { _d } = ev;
      this.selectYear = _d;
      this.picker.close()
    }

   /*-----Main Banner-----------*/
   statisticsBannerData = [
    {
      id: '1',
      banner_heading: 'Statistics',
      banner_desc:
        'Launched in 1979, Sri Lanka’s National Carrier is an award winning airline with a solid reputation for service, comfort, safety, reliability, and punctuality.',
      banner_image: 'assets/images/about-srilankan-cargo/intro-image.jpg',
    },
  ];

   /**------document types----- */


  /**------test pdf location------ */
  title = 'sample';
  // public page = 2;
  constructor() {
    pdfDefaultOptions.assetsFolder = 'assets/ng-pdf-config';
   }
  //  public pageLabel!: string;


 pdfView=false;

  ngOnInit(): void {
     $.getScript('../assets/scripts/commonScript.js');
     setTimeout(() => this.pdfView = true, 10);
    
    
  }

  
  ngAfterViewInit() {
    console.log(localStorage.getItem("url"));
  }
  

}
