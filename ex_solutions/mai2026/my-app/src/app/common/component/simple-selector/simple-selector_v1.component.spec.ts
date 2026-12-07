import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleSelectorComponentV1 } from './simple-selector_v1.component';
import { inputBinding } from '@angular/core';
import { By } from '@angular/platform-browser';
import { vi} from 'vitest';

describe('SimpleSelectorComponentV1', () => {
  let component: SimpleSelectorComponentV1;
  let fixture: ComponentFixture<SimpleSelectorComponentV1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleSelectorComponentV1]
    })
    .compileComponents();


    fixture = TestBed.createComponent(SimpleSelectorComponentV1, {
      bindings: [
        inputBinding('values', () => ['red' , 'green' , 'blue'])
              ]
      });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


    it('returning choosen selection', async () => {
      const outputChoixEmitSpy = vi.spyOn(component.choix,'emit');
      const select: HTMLSelectElement = fixture.debugElement.query(By.css('#selection')).nativeElement;
      select.value = select.options[1].value;  // <-- select second possible value (at index 1)
      select.dispatchEvent(new Event('change'));
      await fixture.whenStable();
      expect( component.sel).toBe('green'); //check selection in local variable/memory of component
    
      expect(outputChoixEmitSpy).toHaveBeenCalledOnce();
      expect(outputChoixEmitSpy).toHaveBeenCalledWith('green');
  });


});

//lancer la commande suivante :
//ng test --include=**/simple-selector_v1.component.spec.ts
