import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-simple-selector_v1',
  imports: [FormsModule],
  templateUrl: './simple-selector_v1.component.html',
  styleUrl: './simple-selector.component.css',
})
export class SimpleSelectorComponentV1 {
    title = input("selector");

    values = input<string[]>([]);  //valeurs possibles (à choisir)
    choix = output<string>(); //évenement choix effectué

    sel:string=""; //sélection interne

    onSelection(){
        this.choix.emit(this.sel);
    }
}
