import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { IsbnMetadata } from '../Models/isbn-metadata';

@Service()
export class IsbnService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/Isbn`;

  // US049 - metadados para pré-preencher o formulário de submissão (aceita o ISBN com ou sem hífenes)
  getMetadataByIsbn(isbn: string): Observable<IsbnMetadata> {
    return this.webApiClient.get<IsbnMetadata>(`${this.theServerURL}/${encodeURIComponent(isbn.trim())}`);
  }
}
