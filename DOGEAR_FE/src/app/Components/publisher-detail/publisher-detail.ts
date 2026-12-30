import { Component, input } from '@angular/core';
import { Publisher } from '../../Models/publisher';

// US054 - dados de uma editora
@Component({
  imports: [],
  selector: 'app-publisher-detail',
  styleUrl: './publisher-detail.css',
  templateUrl: './publisher-detail.html',
})
export class PublisherDetail {
  publisher = input<Publisher>();
}
