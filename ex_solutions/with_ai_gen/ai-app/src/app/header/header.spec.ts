import { TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    })
      .compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.componentRef.setInput('title', 'Test App');
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the given title', async () => {
    const fixture = TestBed.createComponent(Header);
    fixture.componentRef.setInput('title', 'Test App');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Test App');
  });
});
