import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadicalCategoriesComponent } from './radical-categories.component';

describe('RadicalCategoriesComponent', () => {
  let component: RadicalCategoriesComponent;
  let fixture: ComponentFixture<RadicalCategoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadicalCategoriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadicalCategoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
