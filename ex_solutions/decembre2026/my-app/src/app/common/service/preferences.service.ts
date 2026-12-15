import { Service, signal } from '@angular/core';

@Service() //depuis angular 22
/*
alternative possible de angular 2 à angular 21/22:
@Injectable({
   providedIn: 'root'
})
*/
export class PreferencesService {

    public couleurFondPreferee = signal<string>('lightgrey');
    constructor() { }
}
