import { Component, OnInit, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CatalogDetail } from '../../Models/catalog-detail';
import { ReviewsSummary } from '../../Models/reviews-summary';
import { CatalogService } from '../../Services/catalog.service';
import { ReviewService } from '../../Services/review.service';
import { PublicMenu } from '../public-menu/public-menu';
import { errorMessage } from '../../Utils/error-message';

// US039 - consultar o detalhe de uma publicação: metadados, classificação média e comentários aprovados
// (os comentários com spoilers ficam ocultos até o utilizador pedir para os ver)
@Component({
  imports: [DatePipe, RouterLink, PublicMenu],
  selector: 'app-publication-detail',
  styleUrl: './publication-detail.css',
  templateUrl: './publication-detail.html',
})
export class PublicationDetail implements OnInit {
  private readonly service = inject(CatalogService);
  private readonly reviewService = inject(ReviewService);

  id = input.required<number>();      // vem do URL: /catalogo/:id

  protected readonly thePublication = signal<CatalogDetail | undefined>(undefined);
  protected readonly theSummary = signal<ReviewsSummary | undefined>(undefined);
  protected readonly shownSpoilers = signal<string[]>([]);     // comentários com spoilers que o utilizador pediu para ver
  protected readonly message = signal('');

  ngOnInit(): void {
    this.service.getPublicationById(this.id()).subscribe({
      next: response => this.thePublication.set(response),
      error: e => this.message.set(errorMessage(e))
    });
    this.reviewService.getSummary(this.id()).subscribe({
      next: response => this.theSummary.set(response),
      error: e => this.message.set(`Não foi possível obter as avaliações: ${errorMessage(e)}`)
    });
  }

  showSpoiler(commentId: string): void {
    this.shownSpoilers.update(ids => [...ids, commentId]);
  }
}
