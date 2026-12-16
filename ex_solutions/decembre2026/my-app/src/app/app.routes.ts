import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { LoginComponent } from './login/login';
import { Basic } from './basic/basic';
import { Conversion } from './conversion/conversion';
import { DeviseComponent } from './devise/devise.component';

export const routes: Routes = [
    { path: 'ngr-welcome', component: Welcome },
    { path: '', redirectTo: '/ngr-welcome', pathMatch: 'full'},
    { path: 'ngr-login', component: LoginComponent },
    { path: 'ngr-basic', component: Basic },
    { path: 'ngr-devise', component: DeviseComponent },
    { path: '**', redirectTo: '/ngr-welcome', pathMatch: 'full'}
];
