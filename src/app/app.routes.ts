import { Routes } from '@angular/router';
import { Cadastro } from './pages/cadastro/cadastro';
import { Consulta } from './pages/consulta/consulta';

export const routes: Routes = [
  {
    path: 'cadastro', component: Cadastro
  },
  {
    path: 'consulta', component: Consulta
  },
];
