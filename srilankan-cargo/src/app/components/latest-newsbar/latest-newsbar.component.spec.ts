import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestNewsbarComponent } from './latest-newsbar.component';

describe('LatestNewsbarComponent', () => {
  let component: LatestNewsbarComponent;
  let fixture: ComponentFixture<LatestNewsbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LatestNewsbarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LatestNewsbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
