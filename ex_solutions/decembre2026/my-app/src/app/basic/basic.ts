import { Component, signal } from '@angular/core';
import { Tva } from './tva/tva';
import { Calculatrice } from './calculatrice/calculatrice';
import { SimpleSelector } from '../common/component/simple-selector/simple-selector';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink, RouterOutlet } from '@angular/router';


@Component({
  imports: [Tva, Calculatrice, SimpleSelector, MatTabsModule, RouterOutlet,RouterLink],
  selector: 'app-basic',
  styleUrl: './basic.css',
  templateUrl: './basic.html',
})
export class Basic {
  couleurChoisie=signal("red");
}
