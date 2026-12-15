import { Component, input, model, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-simple-selector',
  styleUrl: './simple-selector.css',
  templateUrl: './simple-selector.html',
})
export class SimpleSelector {
  title = input("choix ???");
  values = input<string[]>([]);
  choix = model<string>("?");
  

  onChoixInterne(valeurChoisie : string){
    this.choix.set(valeurChoisie);
  }
}
