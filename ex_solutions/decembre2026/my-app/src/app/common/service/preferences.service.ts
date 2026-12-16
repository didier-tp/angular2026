import { effect, Service, Signal, signal, WritableSignal } from '@angular/core';

@Service() //depuis angular 22
/*
alternative possible de angular 2 à angular 21/22:
@Injectable({
   providedIn: 'root'
})
*/
export class PreferencesService {

   public couleurFondPreferee = signal<string>('lightgrey');

   public syncCouleurInStorageEffect = effect(
     ()=>{  localStorage.setItem('preferences.couleurFond',
                                  this.couleurFondPreferee());}
   );
        
    constructor() { 
        let c = localStorage.getItem('preferences.couleurFond');
        this.couleurFondPreferee.set(c?c:'lightgrey');
    }
}
