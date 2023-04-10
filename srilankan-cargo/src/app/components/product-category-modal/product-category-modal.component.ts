import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-product-category-modal',
  templateUrl: './product-category-modal.component.html',
  styleUrls: ['./product-category-modal.component.scss']
})
export class ProductCategoryModalComponent implements OnInit {
  @Input()categoryData:any;

  constructor(public activeModal: NgbActiveModal) { }

  ngOnInit(): void {
  }


  redirectTo(route:string){
    console.log(route)
  }

}
