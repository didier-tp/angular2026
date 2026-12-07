import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderComponent } from './header.component';
import { PreferencesService } from '../common/service/preferences.service';
import { ActivatedRoute } from '@angular/router';
import { inputBinding } from '@angular/core';


describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {

     const stubPreferencesService = {
       get couleurFondPreferee():string{
          return 'red';
         }
    };

       
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [  {provide : PreferencesService, 
                        useValue : stubPreferencesService } ,
                      { provide: ActivatedRoute,  useValue: { } }
        ]
    })
    .compileComponents();

    //fixture = TestBed.createComponent(HeaderComponent);
    //component = fixture.componentInstance;
    //fixture.componentRef.setInput('titre', 'my-ng-app');//sinon 'titre_par_defaut'

    fixture = TestBed.createComponent(HeaderComponent, {
      bindings: [
        inputBinding('titre', () => 'my-ng-app')
              ]
      });
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have choosen titre', () => {
    const compNativeElt = fixture.debugElement.nativeElement;
     let spanTitreElt = compNativeElt.querySelector('#spanTitre');
     console.log("titre:"  + spanTitreElt.textContent); 
    expect( spanTitreElt.textContent  ).toBe('my-ng-app');
  });
});

//lancer la commande suivante :
//ng test --include=**/header.component.spec.ts