import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FindNearestsizeComponent } from './find-nearestsize.component';

describe('FindNearestsizeComponent', () => {
  let component: FindNearestsizeComponent;
  let fixture: ComponentFixture<FindNearestsizeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FindNearestsizeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FindNearestsizeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
