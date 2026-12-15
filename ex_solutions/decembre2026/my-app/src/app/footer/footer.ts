import { Component, inject } from '@angular/core';
import { PreferencesService } from '../common/service/preferences.service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {

  listeCouleurs : string[] = [ "lightyellow", "white",
"lightgrey" , "lightgreen" , "lightpink" , "lightblue"] ;

public preferencesService = inject(PreferencesService) ;
/*
//ancienne injection par constructeur
constructor(public preferencesService : PreferencesService) { }
*/

}
