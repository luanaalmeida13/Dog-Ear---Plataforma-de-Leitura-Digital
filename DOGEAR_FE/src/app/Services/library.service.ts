import { Service, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { LibraryItem } from '../Models/library-item';

@Service()
export class LibraryService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  // filtros opcionais: estado de leitura e/ou estante
  getLibrary(readerId: string, readingStatus: string, shelfId: string): Observable<LibraryItem[]> {
    let params = new HttpParams();
    if (readingStatus) {
      params = params.set('readingStatus', readingStatus);
    }
    if (shelfId) {
      params = params.set('shelfId', shelfId);
    }
    return this.webApiClient.get<LibraryItem[]>(`${this.theServerURL}/${readerId}/library`, { params });
  }

  addPublication(readerId: string, publicationId: number): Observable<LibraryItem> {
    return this.webApiClient.post<LibraryItem>(`${this.theServerURL}/${readerId}/library`, { publicationId });
  }

  removePublication(readerId: string, publicationId: number): Observable<void> {
    return this.webApiClient.delete<void>(`${this.theServerURL}/${readerId}/library/${publicationId}`);
  }
}
