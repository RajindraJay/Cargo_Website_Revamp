import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialServicesNewComponent } from './special-services-new.component';

describe('SpecialServicesNewComponent', () => {
  let component: SpecialServicesNewComponent;
  let fixture: ComponentFixture<SpecialServicesNewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialServicesNewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpecialServicesNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
