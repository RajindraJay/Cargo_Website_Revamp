import { Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { NgbModal, NgbModalConfig } from '@ng-bootstrap/ng-bootstrap';
import { NetworkMapModalComponent } from '../../network-map-modal/network-map-modal.component';

@Component({
  selector: 'app-our-network-item',
  templateUrl: './our-network-item.component.html',
  styleUrls: ['./our-network-item.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OurNetworkItemComponent implements OnInit {
  @Input() sliderImages:any

  constructor(config: NgbModalConfig, private modalService: NgbModal) {
    config.backdrop = 'static';
    config.keyboard = false;
   }

  ngOnInit(): void {
  }


  /*----Onclick seat map button-----*/
openNetworkMapModal(imageTitle:any) {
  const modalRef = this.modalService.open(NetworkMapModalComponent, {
    size: 'lg',
    windowClass: 'network-map-frame',
    centered: true,
  });
  localStorage.setItem("selectedmap",imageTitle)
  //modalRef.componentInstance.fleetSeatMap = item;
}

}
