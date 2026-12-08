import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);

  username = '';
  password = '';
  error = '';

  entrar() {
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/reservas']),
      error: () => (this.error = 'Usuario o contraseña incorrectos')
    });
  }
}
