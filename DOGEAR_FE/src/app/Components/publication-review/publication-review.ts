import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Publication } from '../../Models/publication';

// US052 - detalhe de uma publicação submetida, para o curador a analisar antes de a aprovar ou rejeitar
@Component({
  imports: [DatePipe],
  selector: 'app-publication-review',
  styleUrl: './publication-review.css',
  templateUrl: './publication-review.html',
})
export class PublicationReview {
  publication = input<Publication>();
}
