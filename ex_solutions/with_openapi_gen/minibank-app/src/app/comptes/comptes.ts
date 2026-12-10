import { Component , inject } from '@angular/core';
import { CompteRestCtrlService } from '../api/services/compteRestCtrl.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [],
  selector: 'app-comptes',
  styleUrl: './comptes.css',
  templateUrl: './comptes.html',
})
export class Comptes {
  comptesService = inject(CompteRestCtrlService);

  comptes = toSignal(this.comptesService.getComptesByCriteria());

  ngOnInit(){
    /*
    console.log("ngOnInit");
    this.comptesService.getComptesByCriteria().subscribe(
      {
        next:(comptes)=>{console.log("comptes="+JSON.stringify(comptes));},
        error: (err)=>{console.log("err="+err);}
      }
    );
    */
  }
}


