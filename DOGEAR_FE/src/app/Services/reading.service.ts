import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Page } from '../Models/page';

@Service()
export class ReadingService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  private pagesURL(readerId: string, publicationId: number): string {
    return `${this.theServerURL}/${readerId}/library/${publicationId}/pages`;
  }

  // US046 - página atual, sem alterar o progresso (ao abrir o ecrã de leitura)
  getCurrentPage(readerId: string, publicationId: number): Observable<Page> {
    return this.webApiClient.get<Page>(`${this.pagesURL(readerId, publicationId)}/current`);
  }

  // US046 - ler a página seguinte
  readNextPage(readerId: string, publicationId: number): Observable<Page> {
    return this.webApiClient.post<Page>(`${this.pagesURL(readerId, publicationId)}/next`, {});
  }

  // US046 - ler a página anterior
  readPreviousPage(readerId: string, publicationId: number): Observable<Page> {
    return this.webApiClient.post<Page>(`${this.pagesURL(readerId, publicationId)}/previous`, {});
  }
  
  // US047 - ir para uma posição (de um marcador, destaque ou nota)
  readPageAt(readerId: string, publicationId: number, position: number): Observable<Page> {
    return this.webApiClient.post<Page>(`${this.pagesURL(readerId, publicationId)}/${position}`, {});
  }
}