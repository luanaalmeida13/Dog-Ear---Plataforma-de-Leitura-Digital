import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// menu da editora (US049, US050, US051)
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-publisher-menu',
  styleUrl: './publisher-menu.css',
  templateUrl: './publisher-menu.html',
})
export class PublisherMenu {
  publisherId = input.required<string>();
}
