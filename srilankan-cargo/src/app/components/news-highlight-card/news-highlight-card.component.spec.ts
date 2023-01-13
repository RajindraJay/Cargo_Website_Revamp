import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewsHighlightCardComponent } from './news-highlight-card.component';

describe('NewsHighlightCardComponent', () => {
  let component: NewsHighlightCardComponent;
  let fixture: ComponentFixture<NewsHighlightCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewsHighlightCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewsHighlightCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
