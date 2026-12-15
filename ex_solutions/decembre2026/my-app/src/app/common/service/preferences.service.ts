import { Service, Signal, signal, WritableSignal } from '@angular/core';

@Service() //depuis angular 22
/*
alternative possible de angular 2 à angular 21/22:
@Injectable({
   providedIn: 'root'
})
*/
export class PreferencesService {

   // public couleurFondPreferee = signal<string>('lightgrey');
   private _couleurFondPreferee = signal<string>('lightgrey');

   public get couleurFondPreferee():Signal<string>{
    return this._couleurFondPreferee;
   }

   public get couleurFondPrefereeViaGetSet():string{
    return this._couleurFondPreferee();
   }

   public set couleurFondPrefereeViaGetSet(c: string){
        this._couleurFondPreferee.set(c);
        localStorage.setItem('preferences.couleurFond',c);
   }

    constructor() { 
        let c = localStorage.getItem('preferences.couleurFond');
        this._couleurFondPreferee.set(c?c:'lightgrey');
    }
}
