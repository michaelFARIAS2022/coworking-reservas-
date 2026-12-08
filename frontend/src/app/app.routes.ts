import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { ListaReservas } from './pages/lista-reservas/lista-reservas';

export const routes: Routes = [
    {path: 'login', component: Login},
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    { path: 'reservas', component: ListaReservas },
];
