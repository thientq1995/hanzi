import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadicalCategoryDetailComponent } from './radical-category-detail.component';

describe('RadicalCategoryDetailComponent', () => {
  let component: RadicalCategoryDetailComponent;
  let fixture: ComponentFixture<RadicalCategoryDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadicalCategoryDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadicalCategoryDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
