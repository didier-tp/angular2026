import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { DeviseService } from '../common/service/devise.service';
import { Devise } from '../common/data/devise';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-conversion',
  styleUrl: './conversion.css',
  templateUrl: './conversion.html',
})
export class Conversion {

  montant = signal(0);
  codeDeviseSource=signal("?");
  codeDeviseCible=signal("?");
  montantConverti=signal(0);
  listeDevises= signal< Devise[]>([]); //à choisir dans liste déroulante.

  _deviseService = inject(DeviseService);

  onConvertir() {
    console.log("debut de onConvertir")
    this._deviseService.convertir$(this.montant(),
      this.codeDeviseSource(),
      this.codeDeviseCible())
      .subscribe({
        next: (res: number) => {
          this.montantConverti.set(res);
          console.log("resultat obtenu en différé");
        },
        error: (err) => { console.log("error:" + err) }
      });
    console.log("suite immédiate (sans attente) de onConvertir");
    //Attention : sur cette ligne , le résultat n'est à ce stade pas encore connu
    //car appel asynchrone non bloquant et réponse ultérieure via callback
  }

  initListeDevises(tabDevises: Devise[]) {
    this.listeDevises.set(tabDevises);
    if (tabDevises && tabDevises.length > 0) {
      this.codeDeviseSource.set(tabDevises[0].code); //valeur par défaut
      this.codeDeviseCible.set(tabDevises[0].code); //valeur par défaut
    }
  }

  ngOnInit() {
    this._deviseService.getAllDevises$()
      .subscribe({
        next: (tabDev: Devise[]) => { this.initListeDevises(tabDev); },
        error: (err) => { console.log("error:" + err) }
      });
  }

}
