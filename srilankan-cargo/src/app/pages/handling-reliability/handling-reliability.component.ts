import { Component, OnInit } from '@angular/core';
import { ContentServices } from 'src/content.service';

@Component({
  selector: 'app-handling-reliability',
  templateUrl: './handling-reliability.component.html',
  styleUrls: ['./handling-reliability.component.scss']
})
export class HandlingReliabilityComponent implements OnInit {

    /*-----Main Banner-----------*/
    handlingReliabilityBanner = [
      {
        id: '1',
        banner_heading: 'Handling Reliability',
        banner_desc:
          '<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl. <br></p>',
        banner_image: 'assets/images/cargo-center/product-banner.jpg',
      },
    ];
    handlingReliability = [
      {
        id: '1',
        period: 'Period (01 Oct - 31 Oct 2023)',
        exports_total_shipment_handled_ul:'6039',
        exports_shipment_mishandled_ul:'04',
        exports_performance_reliability_ul:'99.94%',
        exports_total_shipment_handled_cal:'4663',
        exports_shipment_mishandled_cal:'NIL',
        exports_performance_reliability_cal:'100%',
        imports_total_shipment_handled_ul:'5474',
        imports_shipment_mishandled_ul:'NIL',
        imports_performance_reliability_ul:'100%',
        imports_total_shipment_handled_cal:'3877',
        imports_shipment_mishandled_cal:'01',
        imports_performance_reliability_cal:'99.98%',
        total_total_shipment_handled:'20053',
        total_shipment_mishandled:'05',
        total_performance_reliability:'99.98%',
      },
      {
        id: '2',
        period: 'Period (01 Nov - 31 Nov 2022)',
        exports_total_shipment_handled_ul:'6039',
        exports_shipment_mishandled_ul:'04',
        exports_performance_reliability_ul:'99.94%',
        exports_total_shipment_handled_cal:'4663',
        exports_shipment_mishandled_cal:'NIL',
        exports_performance_reliability_cal:'100%',
        imports_total_shipment_handled_ul:'5474',
        imports_shipment_mishandled_ul:'NIL',
        imports_performance_reliability_ul:'100%',
        imports_total_shipment_handled_cal:'3877',
        imports_shipment_mishandled_cal:'01',
        imports_performance_reliability_cal:'99.98%',
        total_total_shipment_handled:'20053',
        total_shipment_mishandled:'05',
        total_performance_reliability:'99.98%',
      },
      {
        id: '3',
        period: 'Period (01 Dec - 31 Dec 2022)',
        exports_total_shipment_handled_ul:'6039',
        exports_shipment_mishandled_ul:'04',
        exports_performance_reliability_ul:'99.94%',
        exports_total_shipment_handled_cal:'4663',
        exports_shipment_mishandled_cal:'NIL',
        exports_performance_reliability_cal:'100%',
        imports_total_shipment_handled_ul:'5474',
        imports_shipment_mishandled_ul:'NIL',
        imports_performance_reliability_ul:'100%',
        imports_total_shipment_handled_cal:'3877',
        imports_shipment_mishandled_cal:'01',
        imports_performance_reliability_cal:'99.98%',
        total_total_shipment_handled:'20053',
        total_shipment_mishandled:'05',
        total_performance_reliability:'99.98%',
      },
      {
        id: '4',
        period: 'Period (01 Jan - 30 Jan 2022)',
        exports_total_shipment_handled_ul:'6039',
        exports_shipment_mishandled_ul:'04',
        exports_performance_reliability_ul:'99.94%',
        exports_total_shipment_handled_cal:'4663',
        exports_shipment_mishandled_cal:'NIL',
        exports_performance_reliability_cal:'100%',
        imports_total_shipment_handled_ul:'5474',
        imports_shipment_mishandled_ul:'NIL',
        imports_performance_reliability_ul:'100%',
        imports_total_shipment_handled_cal:'3877',
        imports_shipment_mishandled_cal:'01',
        imports_performance_reliability_cal:'99.98%',
        total_total_shipment_handled:'20053',
        total_shipment_mishandled:'05',
        total_performance_reliability:'99.98%',
      },
    ];

   
  

  constructor(private contentServices: ContentServices) { }
    data: any = {
    PageCode: 'PA002',
    InnerPageCode: 'IP009',
    CompoentList: ['COM065','COM066'],
    LanguageCode: 'CLG001',
  };
  ngOnInit(): void {
    this.contentServices.getAllComponents(this.data).subscribe((result) => {
      this.handlingReliabilityBanner = JSON.parse(result[0].subComponent);
      this.handlingReliability = JSON.parse(result[1].subComponent);
      this.handlingReliability = this.handlingReliability.reverse();
    });
  }

}
