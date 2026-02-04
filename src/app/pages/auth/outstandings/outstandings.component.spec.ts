import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutstandingsComponent } from './outstandings.component';

describe('OutstandingsComponent', () => {
  let component: OutstandingsComponent;
  let fixture: ComponentFixture<OutstandingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OutstandingsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OutstandingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
