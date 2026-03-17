import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadCandidates } from './load-candidates';

describe('LoadCandidates', () => {
  let component: LoadCandidates;
  let fixture: ComponentFixture<LoadCandidates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadCandidates],
    }).compileComponents();

    fixture = TestBed.createComponent(LoadCandidates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
