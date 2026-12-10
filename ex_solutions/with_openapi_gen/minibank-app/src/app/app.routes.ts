import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { Comptes } from './comptes/comptes';

export const routes: Routes = [
   { path: 'welcome', component: Welcome },
    { path: '', redirectTo: '/welcome', pathMatch: 'full'},
    { path: 'comptes', component: Comptes } ,
    { path: '**', redirectTo: '/welcome', pathMatch: 'full' }
];
