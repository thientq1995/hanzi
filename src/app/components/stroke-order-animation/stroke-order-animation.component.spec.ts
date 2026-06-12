import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrokeOrderAnimationComponent } from './stroke-order-animation.component';

describe('StrokeOrderAnimationComponent', () => {
  let component: StrokeOrderAnimationComponent;
  let fixture: ComponentFixture<StrokeOrderAnimationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrokeOrderAnimationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StrokeOrderAnimationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
