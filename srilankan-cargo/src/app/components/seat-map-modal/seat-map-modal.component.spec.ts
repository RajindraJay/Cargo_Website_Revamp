import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeatMapModalComponent } from './seat-map-modal.component';

describe('SeatMapModalComponent', () => {
  let component: SeatMapModalComponent;
  let fixture: ComponentFixture<SeatMapModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SeatMapModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeatMapModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
