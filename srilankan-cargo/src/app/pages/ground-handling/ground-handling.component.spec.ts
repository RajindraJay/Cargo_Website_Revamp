import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroundHandlingComponent } from './ground-handling.component';

describe('GroundHandlingComponent', () => {
  let component: GroundHandlingComponent;
  let fixture: ComponentFixture<GroundHandlingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GroundHandlingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroundHandlingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
