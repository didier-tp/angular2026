import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SimpleSelector } from './simple-selector';

describe('SimpleSelector', () => {
  let component: SimpleSelector;
  let fixture: ComponentFixture<SimpleSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleSelector],
    }).compileComponents();

    fixture = TestBed.createComponent(SimpleSelector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
