import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HandlingReliabilityTableComponent } from './handling-reliability-table.component';

describe('HandlingReliabilityTableComponent', () => {
  let component: HandlingReliabilityTableComponent;
  let fixture: ComponentFixture<HandlingReliabilityTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HandlingReliabilityTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HandlingReliabilityTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
