import { Service, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CatalogPage } from '../Models/catalog-page';
import { CatalogDetail } from '../Models/catalog-detail';
import { CatalogFilters } from '../Models/catalog-filters';

@Service()
export class CatalogService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/Catalog`;

  // US038 - pesquisa pública: só se enviam os filtros preenchidos
  search(filters: CatalogFilters, page: number): Observable<CatalogPage> {
    let params = new HttpParams().set('page', page);
    for (const [key, value] of Object.entries(filters)) {
      if (value) {
        params = params.set(key, value);
      }
    }
    return this.webApiClient.get<CatalogPage>(this.theServerURL, { params });
  }

  // com o readerId, cada publicação traz includedInPlan (incluída ou não no plano do leitor)
  searchForReader(readerId: string, title: string, page: number): Observable<CatalogPage> {
    let params = new HttpParams().set('readerId', readerId).set('page', page);
    if (title) {
      params = params.set('title', title);
    }
    return this.webApiClient.get<CatalogPage>(this.theServerURL, { params });
  }

  // US039 - detalhe de uma publicação do catálogo
  getPublicationById(id: number): Observable<CatalogDetail> {
    return this.webApiClient.get<CatalogDetail>(`${this.theServerURL}/${id}`);
  }
}
