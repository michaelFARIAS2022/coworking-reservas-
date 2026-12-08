import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Reserva, Reservas } from '../../services/reservas';

@Component({
  selector: 'app-reserva-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './reserva-form.html',
  styleUrl: './reserva-form.css',
})
export class ReservaForm implements OnInit {
  private reservasService = inject(Reservas);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;
  fecha = signal('');
  horaInicio = signal('');
  horaFin = signal('');
  cantidad = signal(1);
  errores = signal<Record<string, string[]>>({});

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.reservasService.obtener(this.id).subscribe((r) => {
        this.fecha.set(r.fecha);
        this.horaInicio.set(r.hora_inicio);
        this.horaFin.set(r.hora_fin);
        this.cantidad.set(r.cantidad_personas);
      });
    }
  }

  guardar() {
    const datos: Reserva = {
      fecha: this.fecha(),
      hora_inicio: this.horaInicio(),
      hora_fin: this.horaFin(),
      cantidad_personas: this.cantidad(),
    };

    const peticion = this.id
      ? this.reservasService.editar(this.id, datos)
      : this.reservasService.crear(datos);

    peticion.subscribe({
      next: () => this.router.navigate(['/reservas']),
      error: (e) => this.errores.set(e.error),
    });
  }
}