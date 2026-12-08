import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { ListaReservas } from './pages/lista-reservas/lista-reservas';
import { ReservaForm } from './pages/reserva-form/reserva-form';

export const routes: Routes = [
    {path: 'login', component: Login},
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    { path: 'reservas/nueva', component: ReservaForm },
    { path: 'reservas/:id/editar', component: ReservaForm },
    { path: 'reservas', component: ListaReservas },
];
