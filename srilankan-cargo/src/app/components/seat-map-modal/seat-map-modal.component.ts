import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-seat-map-modal',
  templateUrl: './seat-map-modal.component.html',
  styleUrls: ['./seat-map-modal.component.scss'],
})
export class SeatMapModalComponent implements OnInit {
  @Input()fleetSeatMap:any;
  
  require: any
  // FileSaver = require('file-saver');
  constructor(public activeModal: NgbActiveModal) {
    
  }

  

  ngOnInit(): void {}
  downloadPdf() {
    const pdfUrl ='/assets/pdf/our-fleet/Seatmap-A350.pdf';
    const pdfName ='doc';
    this.FileSaver.saveAs(pdfUrl, pdfName);
  }
}
