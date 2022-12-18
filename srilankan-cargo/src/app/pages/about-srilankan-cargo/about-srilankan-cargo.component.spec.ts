import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutSrilankanCargoComponent } from './about-srilankan-cargo.component';

describe('AboutSrilankanCargoComponent', () => {
  let component: AboutSrilankanCargoComponent;
  let fixture: ComponentFixture<AboutSrilankanCargoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutSrilankanCargoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutSrilankanCargoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
