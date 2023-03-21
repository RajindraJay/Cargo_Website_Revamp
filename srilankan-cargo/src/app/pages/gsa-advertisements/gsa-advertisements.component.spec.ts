import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GsaAdvertisementsComponent } from './gsa-advertisements.component';

describe('GsaAdvertisementsComponent', () => {
  let component: GsaAdvertisementsComponent;
  let fixture: ComponentFixture<GsaAdvertisementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GsaAdvertisementsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GsaAdvertisementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
