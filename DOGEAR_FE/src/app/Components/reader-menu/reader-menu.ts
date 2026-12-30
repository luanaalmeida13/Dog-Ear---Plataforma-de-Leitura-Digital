import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-reader-menu',
  styleUrl: './reader-menu.css',
  templateUrl: './reader-menu.html',
})
export class ReaderMenu {
  protected readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readerId = input.required<string>();

  // US057 - terminar sessão
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
