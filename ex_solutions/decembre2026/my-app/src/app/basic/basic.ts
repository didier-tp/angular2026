import { Component, signal } from '@angular/core';
import { Tva } from './tva/tva';
import { Calculatrice } from './calculatrice/calculatrice';
import { SimpleSelector } from '../common/component/simple-selector/simple-selector';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  imports: [Tva,Calculatrice,SimpleSelector,MatTabsModule],
  selector: 'app-basic',
  styleUrl: './basic.css',
  templateUrl: './basic.html',
})
export class Basic {
  couleurChoisie=signal("red");
}
