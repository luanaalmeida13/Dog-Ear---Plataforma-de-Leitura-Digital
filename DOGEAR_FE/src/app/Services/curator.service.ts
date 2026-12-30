import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Curator } from '../Models/curator';
import { PendingTasks } from '../Models/pending-tasks';
import { Publication } from '../Models/publication';

// validação das publicações submetidas e dos pedidos de alteração pelo curador (CATALOGO_BE)
@Service()
export class CuratorService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/Publications`;

  // curadores registados (ainda não há login de curador: escolhe-se o curador para entrar na sua área)
  getAllCurators(): Observable<Curator[]> {
    return this.webApiClient.get<Curator[]>(`${environment.CATALOGO_BE_URL}/api/Curators`);
  }

  // US052 - publicações submetidas e pedidos de alteração pendentes
  getPendingTasks(): Observable<PendingTasks> {
    return this.webApiClient.get<PendingTasks>(`${this.theServerURL}/curator/pending-tasks`);
  }

  // US052 - detalhe de uma publicação (para analisar a submissão ou ver a versão atual num pedido de alteração)
  getPublicationById(id: number): Observable<Publication> {
    return this.webApiClient.get<Publication>(`${this.theServerURL}/${id}`);
  }

  // US052 - aprovar uma publicação submetida (passa a Published); o curador tem de estar registado
  approvePublication(id: number, curatorId: number): Observable<Publication> {
    return this.webApiClient.patch<Publication>(`${this.theServerURL}/${id}/approve`, { curatorId });
  }

  // US052 - rejeitar uma publicação submetida, com o motivo (obrigatório)
  rejectPublication(id: number, reason: string): Observable<Publication> {
    return this.webApiClient.patch<Publication>(`${this.theServerURL}/${id}/reject`, { reason });
  }

  // US052 - aprovar um pedido de alteração (o título e a sinopse da publicação são atualizados)
  approveChangeRequest(requestId: number, curatorId: number): Observable<unknown> {
    return this.webApiClient.patch(`${this.theServerURL}/metadata-request/${requestId}/approve`, { curatorId });
  }

  // US052 - rejeitar um pedido de alteração, com o motivo (obrigatório)
  rejectChangeRequest(requestId: number, reason: string): Observable<unknown> {
    return this.webApiClient.patch(`${this.theServerURL}/metadata-request/${requestId}/reject`, { reason });
  }
}
