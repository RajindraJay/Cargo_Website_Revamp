import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewshightlightBannerItemComponent } from './newshightlight-banner-item.component';

describe('NewshightlightBannerItemComponent', () => {
  let component: NewshightlightBannerItemComponent;
  let fixture: ComponentFixture<NewshightlightBannerItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewshightlightBannerItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewshightlightBannerItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
