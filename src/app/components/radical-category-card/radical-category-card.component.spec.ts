import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadicalCategoryCardComponent } from './radical-category-card.component';

describe('RadicalCategoryCardComponent', () => {
  let component: RadicalCategoryCardComponent;
  let fixture: ComponentFixture<RadicalCategoryCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadicalCategoryCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadicalCategoryCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
