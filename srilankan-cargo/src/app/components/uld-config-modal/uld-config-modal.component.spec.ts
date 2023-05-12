import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UldConfigModalComponent } from './uld-config-modal.component';

describe('UldConfigModalComponent', () => {
  let component: UldConfigModalComponent;
  let fixture: ComponentFixture<UldConfigModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UldConfigModalComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UldConfigModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
