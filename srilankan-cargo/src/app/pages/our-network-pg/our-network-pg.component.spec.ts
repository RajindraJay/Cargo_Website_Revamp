import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurNetworkPgComponent } from './our-network-pg.component';

describe('OurNetworkPgComponent', () => {
  let component: OurNetworkPgComponent;
  let fixture: ComponentFixture<OurNetworkPgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OurNetworkPgComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurNetworkPgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
