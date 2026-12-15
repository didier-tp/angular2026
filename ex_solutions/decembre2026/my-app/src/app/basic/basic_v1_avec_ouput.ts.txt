import { Component, signal } from '@angular/core';
import { Tva } from './tva/tva';
import { Calculatrice } from './calculatrice/calculatrice';
import { SimpleSelector } from '../common/component/simple-selector/simple-selector';

@Component({
  imports: [Tva,Calculatrice,SimpleSelector],
  selector: 'app-basic',
  styleUrl: './basic.css',
  templateUrl: './basic.html',
})
export class Basic {
  couleurChoisie=signal("?");
  onChoixCouleur(couleur:string){
    this.couleurChoisie.set(couleur);
  }
}
