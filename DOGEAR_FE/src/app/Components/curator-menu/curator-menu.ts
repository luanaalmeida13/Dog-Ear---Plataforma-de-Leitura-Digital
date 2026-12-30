import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-curator-menu',
  styleUrl: './curator-menu.css',
  templateUrl: './curator-menu.html',
})
export class CuratorMenu {
  curatorId = input.required<string>();
}
