import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Highlight } from '../Models/highlight';

@Service()
export class HighlightService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  private highlightsURL(readerId: string, publicationId: number): string {
    return `${this.theServerURL}/${readerId}/publications/${publicationId}/highlights`;
  }

  // US047 - destaques da publicação, ordenados por posição
  getHighlights(readerId: string, publicationId: number): Observable<Highlight[]> {
    return this.webApiClient.get<Highlight[]>(this.highlightsURL(readerId, publicationId));
  }

  // US047 - criar destaque (só nos tipos de publicação que admitem destaques)
  createHighlight(readerId: string, publicationId: number, position: number, text: string, color: string): Observable<Highlight> {
    return this.webApiClient.post<Highlight>(this.highlightsURL(readerId, publicationId), { position, text, color });
  }

  // US047 - eliminar destaque (as notas do destaque também são eliminadas)
  deleteHighlight(readerId: string, publicationId: number, id: string): Observable<void> {
    return this.webApiClient.delete<void>(`${this.highlightsURL(readerId, publicationId)}/${id}`);
  }
}