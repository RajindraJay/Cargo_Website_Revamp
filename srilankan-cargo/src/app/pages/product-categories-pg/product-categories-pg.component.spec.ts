import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductCategoriesPgComponent } from './product-categories-pg.component';

describe('ProductCategoriesPgComponent', () => {
  let component: ProductCategoriesPgComponent;
  let fixture: ComponentFixture<ProductCategoriesPgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductCategoriesPgComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCategoriesPgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
