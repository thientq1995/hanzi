import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadicalCategoryQuizComponent } from './radical-category-quiz.component';

describe('RadicalCategoryQuizComponent', () => {
  let component: RadicalCategoryQuizComponent;
  let fixture: ComponentFixture<RadicalCategoryQuizComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadicalCategoryQuizComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadicalCategoryQuizComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
