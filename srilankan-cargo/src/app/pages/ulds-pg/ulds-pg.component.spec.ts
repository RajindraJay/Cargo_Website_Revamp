import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UldsPgComponent } from './ulds-pg.component';

describe('UldsPgComponent', () => {
  let component: UldsPgComponent;
  let fixture: ComponentFixture<UldsPgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UldsPgComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UldsPgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
