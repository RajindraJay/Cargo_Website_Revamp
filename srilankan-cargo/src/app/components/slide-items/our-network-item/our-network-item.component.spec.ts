import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurNetworkItemComponent } from './our-network-item.component';

describe('OurNetworkItemComponent', () => {
  let component: OurNetworkItemComponent;
  let fixture: ComponentFixture<OurNetworkItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OurNetworkItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurNetworkItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
