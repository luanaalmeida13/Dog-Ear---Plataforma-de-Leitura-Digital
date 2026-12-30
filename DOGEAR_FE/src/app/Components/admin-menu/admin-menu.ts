import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

// menu do administrador (US054, US055, US056)
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-admin-menu',
  styleUrl: './admin-menu.css',
  templateUrl: './admin-menu.html',
})
export class AdminMenu {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
