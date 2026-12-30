import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PublisherStatistics } from '../Models/publisher-statistics';

@Service()
export class StatisticsService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/publishers`;

  // US051 - estatísticas de leitura das publicações da editora (US035 da LEITURA_BE; 404 se a editora não existir)
  getPublisherStatistics(publisherId: string): Observable<PublisherStatistics> {
    return this.webApiClient.get<PublisherStatistics>(`${this.theServerURL}/${publisherId}/statistics`);
  }
}
