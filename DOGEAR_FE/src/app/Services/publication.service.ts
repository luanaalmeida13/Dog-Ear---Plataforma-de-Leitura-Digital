import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ChangeRequest } from '../Models/change-request';
import { NewPublication } from '../Models/new-publication';
import { Publication } from '../Models/publication';
import { PublicationListing } from '../Models/publication-listing';

// publicações da editora (CATALOGO_BE)
@Service()
export class PublicationService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/Publications`;

  // US049 - submeter uma publicação (fica no estado Submitted, à espera do curador)
  createPublication(publication: NewPublication): Observable<Publication> {
    return this.webApiClient.post<Publication>(this.theServerURL, publication);
  }

  // US050 - listar as publicações da editora; sem estado devolve todas (Submitted, Published, Rejected ou Withdrawn)
  getPublications(publisherId: string, status?: string): Observable<PublicationListing[]> {
    const url = status
      ? `${this.theServerURL}/publisher/${publisherId}/status/${status}`
      : `${this.theServerURL}/publisher/${publisherId}`;
    return this.webApiClient.get<PublicationListing[]>(url);
  }

  // US050 - detalhe de uma publicação, para pré-preencher o formulário ao corrigir
  getPublication(id: number): Observable<Publication> {
    return this.webApiClient.get<Publication>(`${this.theServerURL}/${id}`);
  }

  // US050 - corrigir e voltar a submeter uma publicação rejeitada (volta ao estado Submitted)
  resubmitPublication(id: number, publication: NewPublication): Observable<Publication> {
    return this.webApiClient.put<Publication>(`${this.theServerURL}/${id}/resubmit`, publication);
  }

  // US050 - pedir a alteração do título e da sinopse de uma publicação publicada
  requestChange(id: number, request: ChangeRequest): Observable<{ message: string }> {
    return this.webApiClient.post<{ message: string }>(`${this.theServerURL}/${id}/metadata-request`, request);
  }

  // US050 - retirar uma publicação publicada do catálogo (passa ao estado Withdrawn)
  retirePublication(id: number): Observable<{ message: string }> {
    return this.webApiClient.patch<{ message: string }>(`${this.theServerURL}/${id}/retire`, {});
  }
}
