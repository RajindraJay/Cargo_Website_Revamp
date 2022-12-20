import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentnewsHighlightItemComponent } from './recentnews-highlight-item.component';

describe('RecentnewsHighlightItemComponent', () => {
  let component: RecentnewsHighlightItemComponent;
  let fixture: ComponentFixture<RecentnewsHighlightItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RecentnewsHighlightItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecentnewsHighlightItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
