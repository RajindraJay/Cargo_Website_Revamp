import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerticalContactTabComponent } from './vertical-contact-tab.component';

describe('VerticalContactTabComponent', () => {
  let component: VerticalContactTabComponent;
  let fixture: ComponentFixture<VerticalContactTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerticalContactTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerticalContactTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
