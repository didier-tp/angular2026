import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-simple-selector',
  styleUrl: './simple-selector.css',
  templateUrl: './simple-selector.html',
})
export class SimpleSelector {
  title = input("choix ???");
  values = input<string[]>([]);
  choix = output<string>();
  choixInterne : string | undefined = undefined;

  onChoixInterne(valeurChoisie : string){
    this.choixInterne=valeurChoisie;
    this.choix.emit(valeurChoisie); //on remonte la valeur choisie
    //en tant que valeur de l'évenement personnalisé
  }
}
