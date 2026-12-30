import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Subscription } from '../Models/subscription';
import { PendingSubscription } from '../Models/pending-subscription';

@Service()
export class SubscriptionService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  getSubscriptions(readerId: string): Observable<Subscription[]> {
    return this.webApiClient.get<Subscription[]>(`${this.theServerURL}/${readerId}/subscriptions`);
  }

  // subscrição ativa em vigor; null quando o leitor não tem nenhuma (204)
  getActiveSubscription(readerId: string): Observable<Subscription | null> {
    return this.webApiClient.get<Subscription | null>(`${this.theServerURL}/${readerId}/subscriptions/active`);
  }

  requestSubscription(readerId: string, planId: number): Observable<Subscription> {
    return this.webApiClient.post<Subscription>(`${this.theServerURL}/${readerId}/subscriptions`, { planId });
  }

  cancelSubscription(readerId: string, id: string): Observable<Subscription> {
    return this.webApiClient.put<Subscription>(`${this.theServerURL}/${readerId}/subscriptions/${id}/cancel`, {});
  }

  // US055 - pedidos de subscrição pendentes de todos os leitores (administrador)
  getPendingSubscriptions(): Observable<PendingSubscription[]> {
    return this.webApiClient.get<PendingSubscription[]>(`${environment.LEITURA_BE_URL}/api/subscriptions/pending`);
  }

  // US055 - ativar um pedido pendente, depois de confirmado o pagamento
  activateSubscription(readerId: string, id: string): Observable<Subscription> {
    return this.webApiClient.put<Subscription>(`${this.theServerURL}/${readerId}/subscriptions/${id}/activate`, {});
  }
}
