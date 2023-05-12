import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-uld-config-modal',
  templateUrl: './uld-config-modal.component.html',
  styleUrls: ['./uld-config-modal.component.scss']
})
export class UldConfigModalComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
  }

}
