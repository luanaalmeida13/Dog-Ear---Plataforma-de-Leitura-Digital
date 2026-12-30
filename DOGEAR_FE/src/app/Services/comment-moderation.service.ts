import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PendingComment } from '../Models/pending-comment';

// moderação dos comentários pelo curador (LEITURA_BE, US033)
@Service()
export class CommentModerationService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/curator`;

  // US053 - comentários pendentes de moderação, de todas as publicações
  getPendingComments(): Observable<PendingComment[]> {
    return this.webApiClient.get<PendingComment[]>(`${this.theServerURL}/comments/pending`);
  }

  // US053 - aprovar: o comentário passa a ser visível no detalhe da publicação
  approveComment(reviewId: string): Observable<unknown> {
    return this.webApiClient.patch(`${this.theServerURL}/reviews/${reviewId}/moderation`, { status: 'APROVADO' });
  }

  // US053 - rejeitar, com o motivo (obrigatório)
  rejectComment(reviewId: string, rejectionReason: string): Observable<unknown> {
    return this.webApiClient.patch(`${this.theServerURL}/reviews/${reviewId}/moderation`, { status: 'REJEITADO', rejectionReason });
  }
}
