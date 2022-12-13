import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-category-item',
  templateUrl: './product-category-item.component.html',
  styleUrls: ['./product-category-item.component.scss']
})
export class ProductCategoryItemComponent implements OnInit {
  @Input()product_data:any

  constructor() { }

  ngOnInit(): void {
    console.log(this.product_data)
  }

}
