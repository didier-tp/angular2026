import { Component } from '@angular/core';
import { Tva } from './tva/tva';
import { Calculatrice } from './calculatrice/calculatrice';

@Component({
  imports: [Tva,Calculatrice],
  selector: 'app-basic',
  styleUrl: './basic.css',
  templateUrl: './basic.html',
})
export class Basic {}
