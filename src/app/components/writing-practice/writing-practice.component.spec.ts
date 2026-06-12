import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WritingPracticeComponent } from './writing-practice.component';

describe('WritingPracticeComponent', () => {
  let component: WritingPracticeComponent;
  let fixture: ComponentFixture<WritingPracticeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WritingPracticeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WritingPracticeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
