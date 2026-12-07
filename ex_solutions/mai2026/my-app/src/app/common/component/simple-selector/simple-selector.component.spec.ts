import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleSelectorComponent } from './simple-selector.component';
import { inputBinding, signal, twoWayBinding } from '@angular/core';
import { By } from '@angular/platform-browser';

function findElementsByTagAndText(tag:string, text:string) : any {
  return [...document.querySelectorAll(tag)].filter(el =>
    el.textContent.trim() == text
  )
}
function findFirstByTagAndText(tag:string, text:string) : HTMLElement|null {
  let eltArray = findElementsByTagAndText(tag, text);
  if(eltArray.length>0)
    return  <HTMLElement> eltArray[0];
  else 
    return null;
}

describe('SimpleSelectorComponent', () => {
  let component: SimpleSelectorComponent;
  let fixture: ComponentFixture<SimpleSelectorComponent>;
  let leChoix = signal('red'); //valeur initiale

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleSelectorComponent]
    })
    .compileComponents();

     fixture = TestBed.createComponent(SimpleSelectorComponent, {
      bindings: [
        inputBinding('values', () => ['red' , 'green' , 'blue']),
        twoWayBinding('choix' ,leChoix),
              ]
      });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  
it('returning choosen selection', async () => {
      
      const ulElt: HTMLElement = fixture.debugElement.query(By.css('#selection')).nativeElement;
      /*
      let selLiElt :HTMLElement|null=null; 
      for(let liElt of ulElt.childNodes){
          if(liElt.nodeName.toUpperCase() == 'LI' && liElt.textContent == 'green')
             { selLiElt = <HTMLElement> liElt; console.log("selLiElt=" + selLiElt.textContent); break; }
      }
      */
      let selLiElt :HTMLElement|null = findFirstByTagAndText('li','green');
      
      if(selLiElt != null){
           console.log("selLiElt=" + selLiElt.textContent);
           selLiElt.dispatchEvent(new Event('click'));
      }
      await fixture.whenStable();
      expect( component.sel).toBe('green'); //check selection in local variable/memory of component
      expect( leChoix()).toBe('green'); //check selection as output value of two-way model ".choix"
  });

})

//lancer la commande suivante :
//ng test --include=**/simple-selector.component.spec.ts