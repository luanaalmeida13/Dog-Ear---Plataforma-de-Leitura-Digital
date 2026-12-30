import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth.service';
import { PublicMenu } from '../public-menu/public-menu';
import { errorMessage } from '../../Utils/error-message';

// US056/US057 - iniciar sessão como administrador ou leitor
@Component({
  imports: [PublicMenu],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly service = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly message = signal('');

  login(email: string, password: string): void {
    this.service.login(email, password).subscribe({
      // cada papel vai para a sua área
      next: response => response.role === 'Administrator'
        ? this.router.navigate(['/admin/subscricoes'])
        : this.router.navigate(['/leitor', response.id, 'dados']),
      error: e => this.message.set(errorMessage(e))
    });
  }
}
