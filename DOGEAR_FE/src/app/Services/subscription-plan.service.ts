import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SubscriptionPlan, SubscriptionPlanData, SubscriptionPlanDetail, SubscriptionPlanListItem } from '../Models/subscription-plan';

@Service()
export class SubscriptionPlanService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/SubscriptionPlans`;

  getActivePlans(): Observable<SubscriptionPlan[]> {
    return this.webApiClient.get<SubscriptionPlan[]>(`${this.theServerURL}/active`);
  }

  // US054 - todos os planos (ativos e inativos), com o código interno
  getAllPlans(): Observable<SubscriptionPlanListItem[]> {
    return this.webApiClient.get<SubscriptionPlanListItem[]>(this.theServerURL);
  }

  // US054 - detalhe de um plano (máximo de publicações e tipos incluídos)
  getPlanById(id: number): Observable<SubscriptionPlanDetail> {
    return this.webApiClient.get<SubscriptionPlanDetail>(`${this.theServerURL}/${id}`);
  }

  // US054 - registar um plano (maxPublications null -> ilimitado)
  createPlan(data: SubscriptionPlanData): Observable<SubscriptionPlanDetail> {
    return this.webApiClient.post<SubscriptionPlanDetail>(this.theServerURL, data);
  }

  // US054 - alterar um plano; no PUT, um máximo vazio indica-se com isUnlimited = true
  // (o CATALOGO_BE não aceita os dois ao mesmo tempo)
  updatePlan(id: number, data: SubscriptionPlanData): Observable<SubscriptionPlanDetail> {
    const { maxPublications, ...rest } = data;
    const body = maxPublications === null ? { ...rest, isUnlimited: true } : data;
    return this.webApiClient.put<SubscriptionPlanDetail>(`${this.theServerURL}/${id}`, body);
  }

  // US054 - ativar ou inativar um plano (um plano inativo não pode ser subscrito)
  setPlanStatus(id: number, isActive: boolean): Observable<SubscriptionPlanDetail> {
    return this.webApiClient.patch<SubscriptionPlanDetail>(`${this.theServerURL}/${id}`, { isActive });
  }
}
