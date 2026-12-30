import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Bookmark } from '../Models/bookmark';

@Service()
export class BookmarkService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  private bookmarksURL(readerId: string, publicationId: number): string {
    return `${this.theServerURL}/${readerId}/publications/${publicationId}/bookmarks`;
  }

  // US047 - marcadores da publicação, ordenados por posição
  getBookmarks(readerId: string, publicationId: number): Observable<Bookmark[]> {
    return this.webApiClient.get<Bookmark[]>(this.bookmarksURL(readerId, publicationId));
  }

  // US047 - criar marcador (a etiqueta é opcional: só vai no pedido se estiver preenchida)
  createBookmark(readerId: string, publicationId: number, position: number, label: string): Observable<Bookmark> {
    const body = label ? { position, label } : { position };
    return this.webApiClient.post<Bookmark>(this.bookmarksURL(readerId, publicationId), body);
  }

  // US047 - eliminar marcador
  deleteBookmark(readerId: string, publicationId: number, id: string): Observable<void> {
    return this.webApiClient.delete<void>(`${this.bookmarksURL(readerId, publicationId)}/${id}`);
  }
}