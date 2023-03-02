import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RestrictedCommoditiesComponent } from './restricted-commodities.component';

describe('RestrictedCommoditiesComponent', () => {
  let component: RestrictedCommoditiesComponent;
  let fixture: ComponentFixture<RestrictedCommoditiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RestrictedCommoditiesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RestrictedCommoditiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
