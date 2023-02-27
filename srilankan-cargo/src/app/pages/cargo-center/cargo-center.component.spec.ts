import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CargoCenterComponent } from './cargo-center.component';

describe('CargoCenterComponent', () => {
  let component: CargoCenterComponent;
  let fixture: ComponentFixture<CargoCenterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CargoCenterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CargoCenterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
