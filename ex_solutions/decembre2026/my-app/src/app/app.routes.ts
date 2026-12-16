import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { LoginComponent } from './login/login';
import { Basic } from './basic/basic';
import { Conversion } from './conversion/conversion';
import { DeviseComponent } from './devise/devise.component';
import { Calculatrice } from './basic/calculatrice/calculatrice';
import { Tva } from './basic/tva/tva';

export const routes: Routes = [
    { path: 'ngr-welcome', component: Welcome },
    { path: '', redirectTo: '/ngr-welcome', pathMatch: 'full'},
    { path: 'ngr-login', component: LoginComponent },
    { path: 'ngr-basic', component: Basic ,
        children: [
            { path: 'tva', component: Tva },
            { path: 'calculatrice', component: Calculatrice },
            { path: '', redirectTo: 'tva', pathMatch: 'prefix'}
        ]
    },
    { path: 'ngr-devise', component: DeviseComponent },
    { path: '**', redirectTo: '/ngr-welcome', pathMatch: 'full'}
];
