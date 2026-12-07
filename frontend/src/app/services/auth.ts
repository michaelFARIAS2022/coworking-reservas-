import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/api';
  login(username: string, password: string){
    return this.http
    .post<{token: string}>(`${this.apiUrl}/login/`,{username, password})
    .pipe(tap((respuesta) => localStorage.setItem('token',respuesta.token)))
  }
  logout(){
    localStorage.removeItem('token');
  }
  getToken(){
    return localStorage.getItem('token');
  }
  estaLogueado(){
    return this.getToken() !== null;
  }
}
