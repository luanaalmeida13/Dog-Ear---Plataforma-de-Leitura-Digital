import { Component, OnInit, inject, input, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Review } from '../../Models/review';
import { ReviewService } from '../../Services/review.service';
import { errorMessage } from '../../Utils/error-message';

// US048 - avaliar uma publicação concluída, alterar ou eliminar a avaliação e ver o estado de moderação do comentário
@Component({
  imports: [],
  selector: 'app-reader-review',
  styleUrl: './reader-review.css',
  templateUrl: './reader-review.html',
})
export class ReaderReview implements OnInit {
  private readonly service = inject(ReviewService);

  readerId = input.required<string>();
  publicationId = input.required<number>();

  protected readonly ratings = [1, 2, 3, 4, 5];
  protected readonly theReview = signal<Review | null | undefined>(undefined);   // undefined = a carregar; null = ainda não avaliou
  protected readonly message = signal('');

  ngOnInit(): void {
    this.service.getMyReview(this.readerId(), this.publicationId()).subscribe({
      next: response => this.theReview.set(response),
      error: (e: HttpErrorResponse) => {
        // 404 -> o leitor ainda não avaliou esta publicação (não é um erro: mostra o formulário vazio)
        if (e.status === 404) {
          this.theReview.set(null);
        } else {
          this.message.set(errorMessage(e));
        }
      }
    });
  }

  // se ainda não há avaliação cria-a (POST); se já há, altera-a (PUT)
  saveReview(rating: string, comment: string, hasSpoilers: boolean): void {
    const request = this.theReview()
      ? this.service.updateReview(this.readerId(), this.publicationId(), Number(rating), comment.trim(), hasSpoilers)
      : this.service.createReview(this.readerId(), this.publicationId(), Number(rating), comment.trim(), hasSpoilers);

    request.subscribe({
      next: response => {
        this.theReview.set(response);
        this.message.set('Avaliação guardada.');
      },
      error: e => this.message.set(errorMessage(e))
    });
  }

  deleteReview(): void {
    if (!confirm('Eliminar a sua avaliação desta publicação?')) {
      return;
    }
    this.service.deleteReview(this.readerId(), this.publicationId()).subscribe({
      next: () => {
        this.theReview.set(null);
        this.message.set('Avaliação eliminada.');
      },
      error: e => this.message.set(errorMessage(e))
    });
  }
}