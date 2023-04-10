import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
@Component({
  selector: 'app-product-category-modal',
  templateUrl: './product-category-modal.component.html',
  styleUrls: ['./product-category-modal.component.scss'],
})
export class ProductCategoryModalComponent implements OnInit {
  @Input() categoryData: any;

  constructor(public activeModal: NgbActiveModal, private router: Router) {}

  ngOnInit(): void {}

  redirectTo(route: string) {
    if (typeof route !== 'undefined') {
      window.open(route, '_blank');
    } else {
      this.router.navigate([route]);
    }
  }
}
