import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilitiesTabComponent } from './facilities-tab.component';

describe('FacilitiesTabComponent', () => {
  let component: FacilitiesTabComponent;
  let fixture: ComponentFixture<FacilitiesTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FacilitiesTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacilitiesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
