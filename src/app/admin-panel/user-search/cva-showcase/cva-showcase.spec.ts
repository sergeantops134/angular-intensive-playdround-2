import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvaShowcase } from './cva-showcase';

describe('CvaShowcase', () => {
  let component: CvaShowcase;
  let fixture: ComponentFixture<CvaShowcase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvaShowcase]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CvaShowcase);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
