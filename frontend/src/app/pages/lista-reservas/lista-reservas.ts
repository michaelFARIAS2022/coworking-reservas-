import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Reserva, Reservas } from '../../services/reservas';

@Component({
  selector: 'app-lista-reservas',
  imports: [RouterLink],
  templateUrl: './lista-reservas.html',
  styleUrl: './lista-reservas.css',
})
export class ListaReservas implements OnInit {
  private reservasService = inject(Reservas);
  private auth = inject(Auth);
  private router = inject(Router);

  reservas = signal<Reserva[]>([]);

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.reservasService.listar().subscribe((datos) => this.reservas.set(datos));
  }

  borrar(id: number) {
    this.reservasService.borrar(id).subscribe(() => this.cargar());
  }

  salir() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}

