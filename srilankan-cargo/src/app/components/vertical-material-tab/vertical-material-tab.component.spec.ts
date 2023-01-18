import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerticalMaterialTabComponent } from './vertical-material-tab.component';

describe('VerticalMaterialTabComponent', () => {
  let component: VerticalMaterialTabComponent;
  let fixture: ComponentFixture<VerticalMaterialTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerticalMaterialTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerticalMaterialTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
