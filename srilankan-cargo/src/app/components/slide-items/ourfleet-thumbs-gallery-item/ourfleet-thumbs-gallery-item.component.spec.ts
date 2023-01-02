import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurfleetThumbsGalleryItemComponent } from './ourfleet-thumbs-gallery-item.component';

describe('OurfleetThumbsGalleryItemComponent', () => {
  let component: OurfleetThumbsGalleryItemComponent;
  let fixture: ComponentFixture<OurfleetThumbsGalleryItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OurfleetThumbsGalleryItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurfleetThumbsGalleryItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
