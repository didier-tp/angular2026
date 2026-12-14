import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-tva',
  styleUrl: './tva.css',
  templateUrl: './tva.html',
})
export class Tva {
  ht=0;
  tauxPct=20;//en %
  tauxPossibles = [5,10,20];
  tva=0;
  ttc=0;

  onCalculerTvaEtTtc(){
    this.tva = this.ht * this.tauxPct / 100;
    this.ttc = Number(this.tva) + Number(this.ht);
  }
}
