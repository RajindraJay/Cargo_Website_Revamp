import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialServiceItemComponent } from './special-service-item.component';

describe('SpecialServiceItemComponent', () => {
  let component: SpecialServiceItemComponent;
  let fixture: ComponentFixture<SpecialServiceItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialServiceItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpecialServiceItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
