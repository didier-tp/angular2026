import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToFixedPipe } from '../../common/pipe/to-fixed-pipe';

@Component({
  imports: [FormsModule,DecimalPipe,ToFixedPipe],
  selector: 'app-tva',
  styleUrl: './tva.css',
  templateUrl: './tva.html',
})
export class Tva {
  ht=signal(0);
  tauxPct=signal(20);//en %
  tauxPossibles = [5,10,20];
  tva=computed(()=>this.ht() * this.tauxPct()/100);
  ttc=computed(()=> Number(this.ht())+ Number(this.tva()));

  logEffect = effect(()=>{
    let message="ht="+this.ht();
     console.log(message); }
    );
 
 //partie facultative complémentaire:

  mapTauxCategorieProd= new Map<number,string[]>();
  tauxSel = signal<number | undefined> (undefined); //taux sélectionné
  listeCategoriePourTauxSel : string[] = [];

  constructor(){
    this.mapTauxCategorieProd.set(20 , [ "services" ,"outils" , "objets"]);
    this.mapTauxCategorieProd.set(10 , [ "transports" ,"hotels" , "restaurants" , "spectacles" , "médicaments"]);
    this.mapTauxCategorieProd.set(5 , [ "aliments" ,"énergies" , "livres" ]);
  }

  onSelectTaux(t:number){
    this.tauxSel.set(t);
    this.listeCategoriePourTauxSel=this.mapTauxCategorieProd.get(t)??[];
  }


}
