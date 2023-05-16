import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-network-map-modal',
  templateUrl: './network-map-modal.component.html',
  styleUrls: ['./network-map-modal.component.scss']
})
export class NetworkMapModalComponent implements OnInit {

  constructor(public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
    $.getScript('../assets/scripts/ourNetworkMaps.js');
  }

}
