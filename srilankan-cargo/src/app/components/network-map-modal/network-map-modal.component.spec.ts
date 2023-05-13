import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NetworkMapModalComponent } from './network-map-modal.component';

describe('NetworkMapModalComponent', () => {
  let component: NetworkMapModalComponent;
  let fixture: ComponentFixture<NetworkMapModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NetworkMapModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NetworkMapModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
