import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurfleetThumbsgalleryItemComponent } from './ourfleet-thumbsgallery-item.component';

describe('OurfleetThumbsgalleryItemComponent', () => {
  let component: OurfleetThumbsgalleryItemComponent;
  let fixture: ComponentFixture<OurfleetThumbsgalleryItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OurfleetThumbsgalleryItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurfleetThumbsgalleryItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
