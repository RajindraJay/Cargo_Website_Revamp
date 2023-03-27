import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDatepicker } from '@angular/material/datepicker';
import { pdfDefaultOptions } from 'ngx-extended-pdf-viewer';
import { ContentServices } from 'src/content.service';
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

  statisticsDetailData = [
    {
      id: '1',
      document_year: '2023',
      document_type: '1',
      document_pdfurl: 'assets/pdf/statistics/sample.pdf',
    },
    {
      id: '2',
      document_year: '2023',
      document_type: '2',
      document_pdfurl: 'assets/pdf/statistics/Bahrain.pdf',
    },
    {
      id: '3',
      document_year: '2023',
      document_type: '3',
      document_pdfurl: 'assets/pdf/statistics/Bermuda.pdf',
    },
    {
      id: '4',
      document_year: '2023',
      document_type: '4',
      document_pdfurl: 'assets/pdf/statistics/CAASL.pdf',
    },
    {
      id: '1',
      document_year: '2022',
      document_type: '1',
      document_pdfurl: 'assets/pdf/statistics/sample.pdf',
    },
    {
      id: '2',
      document_year: '2022',
      document_type: '2',
      document_pdfurl: 'assets/pdf/statistics/sample.pdf',
    },
    {
      id: '3',
      document_year: '2022',
      document_type: '3',
      document_pdfurl: 'assets/pdf/statistics/sample.pdf',
    },
    {
      id: '4',
      document_year: '2022',
      document_type: '4',
      document_pdfurl: 'assets/pdf/statistics/sample.pdf',
    },
  ];

   /**------document types----- */
   documentTypes = [
    { id : '', docName: 'Select Document Type'},
    { id : '1', docName: 'Airline Wise Exports'},
    { id : '2', docName: 'Airline Wise Imports'},
    { id : '3', docName: 'Total Uplift & Discharge'},
    { id : '4', docName: 'Total Uplift ,Discharge & Transshipment'}
  ];

  newstatisticsDetailData : any;
  pdfurl: string | undefined;
   
  loadDocument(){
     let docYear = (document.getElementById("datePicker") as HTMLInputElement).value;
     let docType = (document.getElementById("docTypeId") as HTMLInputElement).value;
     for(var stat of this.statisticsDetailData){
       if(stat.document_year == docYear && stat.document_type == docType){
         this.newstatisticsDetailData = stat
         this.pdfurl = this.newstatisticsDetailData.document_pdfurl;
         console.log(this.newstatisticsDetailData);
       }
   
     }
  }

  /**------test pdf location------ */
  title = 'sample';
  // public page = 2;
  constructor(private contentServices: ContentServices) {
    pdfDefaultOptions.assetsFolder = 'assets/ng-pdf-config';
   }
   public pageLabel!: string;
   pdfView = false;
   

   data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP009',
    CompoentList: ['COM067','COM068'],
    LanguageCode: 'CLG001',
  };
 

  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.statisticsBannerData = JSON.parse(result[0].subComponent);
      this.statisticsDetailData = JSON.parse(result[1].subComponent);
    });
     $.getScript('../assets/scripts/commonScript.js');
     setTimeout(() => this.pdfView = true, 10);
  
    
  }


  

}
