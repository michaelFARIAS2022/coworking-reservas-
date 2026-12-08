import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Reserva {
  id?: number;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  cantidad_personas: number;
  usuario?: number;
}

@Injectable({
  providedIn: 'root',
})
export class Reservas {
  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/api/reservas/';

  listar() {
    return this.http.get<Reserva[]>(this.apiUrl);
  }

  obtener(id: number) {
    return this.http.get<Reserva>(`${this.apiUrl}${id}/`);
  }

  crear(reserva: Reserva) {
    return this.http.post<Reserva>(this.apiUrl, reserva);
  }

  editar(id: number, reserva: Reserva) {
    return this.http.put<Reserva>(`${this.apiUrl}${id}/`, reserva);
  }

  borrar(id: number) {
    return this.http.delete(`${this.apiUrl}${id}/`);
  }
}