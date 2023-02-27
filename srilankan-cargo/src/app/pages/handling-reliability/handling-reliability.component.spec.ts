import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandlingReliabilityComponent } from './handling-reliability.component';

describe('HandlingReliabilityComponent', () => {
  let component: HandlingReliabilityComponent;
  let fixture: ComponentFixture<HandlingReliabilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HandlingReliabilityComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HandlingReliabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
