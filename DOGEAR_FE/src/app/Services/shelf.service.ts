import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Shelf } from '../Models/shelf';

@Service()
export class ShelfService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  getShelves(readerId: string): Observable<Shelf[]> {
    return this.webApiClient.get<Shelf[]>(`${this.theServerURL}/${readerId}/shelves`);
  }

  createShelf(readerId: string, name: string): Observable<Shelf> {
    return this.webApiClient.post<Shelf>(`${this.theServerURL}/${readerId}/shelves`, { name });
  }

  renameShelf(readerId: string, id: string, name: string): Observable<Shelf> {
    return this.webApiClient.patch<Shelf>(`${this.theServerURL}/${readerId}/shelves/${id}`, { name });
  }

  deleteShelf(readerId: string, id: string): Observable<void> {
    return this.webApiClient.delete<void>(`${this.theServerURL}/${readerId}/shelves/${id}`);
  }

  addPublication(readerId: string, id: string, publicationId: number): Observable<Shelf> {
    return this.webApiClient.post<Shelf>(`${this.theServerURL}/${readerId}/shelves/${id}/publications`, { publicationId });
  }

  removePublication(readerId: string, id: string, publicationId: number): Observable<void> {
    return this.webApiClient.delete<void>(`${this.theServerURL}/${readerId}/shelves/${id}/publications/${publicationId}`);
  }
}
