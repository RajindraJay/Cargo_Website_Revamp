import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-seat-map-modal',
  templateUrl: './seat-map-modal.component.html',
  styleUrls: ['./seat-map-modal.component.scss'],
})
export class SeatMapModalComponent implements OnInit {
  /*----pdf URL link-------*/
  @Input() fleetSeatMap: any;

  /*-----below two lines requireed for open pdf on modal-------*/
  require: any;
  FileSaver = require('file-saver');

  ///////////////////////////////////////////////////////////
  constructor(public activeModal: NgbActiveModal) {}

  ngOnInit(): void {}

  /*---download pdf button for both fleet info and seat map----*/
  downloadPdf(url: any) {
    const pdfUrl = url;
    const pdfName = 'our-fleet';
    this.FileSaver.saveAs(pdfUrl, pdfName);
  }
}
