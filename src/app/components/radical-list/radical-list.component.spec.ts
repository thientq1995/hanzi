import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadicalListComponent } from './radical-list.component';

describe('RadicalListComponent', () => {
  let component: RadicalListComponent;
  let fixture: ComponentFixture<RadicalListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadicalListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadicalListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
