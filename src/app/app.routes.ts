import { Routes } from '@angular/router';
import { FormulaireComponent } from './components/formulaire/formulaire.component';
import { ListeComponent } from './components/liste/liste.component';

export const routes: Routes = [
  { path: '', redirectTo: '/formulaire', pathMatch: 'full' },
  { path: 'formulaire', component: FormulaireComponent },
  { path: 'liste', component: ListeComponent },
  { path: '**', redirectTo: '/formulaire' }
];
