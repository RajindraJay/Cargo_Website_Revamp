import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurfleetThumbsGalleryComponent } from './ourfleet-thumbs-gallery.component';

describe('OurfleetThumbsGalleryComponent', () => {
  let component: OurfleetThumbsGalleryComponent;
  let fixture: ComponentFixture<OurfleetThumbsGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OurfleetThumbsGalleryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurfleetThumbsGalleryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
