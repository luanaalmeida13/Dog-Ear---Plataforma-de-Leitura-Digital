import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Publisher, PublisherData, PublisherListItem } from '../Models/publisher';

// editoras (CATALOGO_BE)
@Service()
export class PublisherService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/Publishers`;

  // US054 - todas as editoras registadas
  getAllPublishers(): Observable<PublisherListItem[]> {
    return this.webApiClient.get<PublisherListItem[]>(this.theServerURL);
  }

  // US054 - dados de uma editora (NIPC, email e morada)
  getPublisherById(id: number): Observable<Publisher> {
    return this.webApiClient.get<Publisher>(`${this.theServerURL}/${id}`);
  }

  // US054 - registar uma editora (o NIPC tem de ser válido e único)
  createPublisher(data: PublisherData): Observable<Publisher> {
    return this.webApiClient.post<Publisher>(this.theServerURL, data);
  }
}
