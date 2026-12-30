import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ReviewsSummary } from '../Models/reviews-summary';
import { Review } from '../Models/review';

@Service()
export class ReviewService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/publications`;
  private readonly readersURL = `${environment.LEITURA_BE_URL}/api/readers`;       // US048 - avaliações do leitor

  // US039 - classificação média e comentários aprovados (consulta pública)
  getSummary(publicationId: number): Observable<ReviewsSummary> {
    return this.webApiClient.get<ReviewsSummary>(`${this.theServerURL}/${publicationId}/reviews/summary`);
  }

  private myReviewURL(readerId: string, publicationId: number): string {
    return `${this.readersURL}/${readerId}/publications/${publicationId}/reviews`;
  }

  // US048 - a avaliação do leitor a esta publicação (404 se ainda não avaliou)
  getMyReview(readerId: string, publicationId: number): Observable<Review> {
    return this.webApiClient.get<Review>(this.myReviewURL(readerId, publicationId));
  }

  // US048 - avaliar: o comentário é opcional e a indicação de spoilers só pode ir com um comentário
  createReview(readerId: string, publicationId: number, rating: number, comment: string, hasSpoilers: boolean): Observable<Review> {
    const body = comment ? { rating, comment, hasSpoilers } : { rating };
    return this.webApiClient.post<Review>(this.myReviewURL(readerId, publicationId), body);
  }

  // US048 - alterar: comentário vazio -> o comentário é removido; se o texto mudar, volta a PENDENTE
  updateReview(readerId: string, publicationId: number, rating: number, comment: string, hasSpoilers: boolean): Observable<Review> {
    return this.webApiClient.put<Review>(this.myReviewURL(readerId, publicationId), { rating, comment, hasSpoilers });
  }

  // US048 - eliminar a avaliação
  deleteReview(readerId: string, publicationId: number): Observable<void> {
    return this.webApiClient.delete<void>(this.myReviewURL(readerId, publicationId));
  }
}