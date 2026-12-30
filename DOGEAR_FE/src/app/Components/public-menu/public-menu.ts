import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// menu do utilizador não autenticado (US038, US039, US040; o login é da US056/US057)
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-public-menu',
  styleUrl: './public-menu.css',
  templateUrl: './public-menu.html',
})
export class PublicMenu {}
