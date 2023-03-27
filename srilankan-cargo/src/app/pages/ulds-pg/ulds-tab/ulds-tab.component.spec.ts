import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UldsTabComponent } from './ulds-tab.component';

describe('UldsTabComponent', () => {
  let component: UldsTabComponent;
  let fixture: ComponentFixture<UldsTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UldsTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UldsTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
