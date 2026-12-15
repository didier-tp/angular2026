import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PreferencesService } from '../common/service/preferences.service';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
   titre = input("titre_par_defaut"); //à afficher coté .html via {{titre()}}

   public preferencesService = inject(PreferencesService) ;

   constructor() { console.log("dans constructeur de Header , titre=" + this.titre())
                 }
  ngOnInit(): void { console.log("dans ngOnInit() de Header , titre=" + this.titre())
                }
}
