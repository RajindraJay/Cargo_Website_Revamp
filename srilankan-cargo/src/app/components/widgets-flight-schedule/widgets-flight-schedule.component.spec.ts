import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WidgetsFlightScheduleComponent } from './widgets-flight-schedule.component';

describe('WidgetsFlightScheduleComponent', () => {
  let component: WidgetsFlightScheduleComponent;
  let fixture: ComponentFixture<WidgetsFlightScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WidgetsFlightScheduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WidgetsFlightScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
