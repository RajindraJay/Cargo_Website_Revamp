import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificationsAndStandardsComponent } from './certifications-and-standards.component';

describe('CertificationsAndStandardsComponent', () => {
  let component: CertificationsAndStandardsComponent;
  let fixture: ComponentFixture<CertificationsAndStandardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CertificationsAndStandardsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CertificationsAndStandardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
