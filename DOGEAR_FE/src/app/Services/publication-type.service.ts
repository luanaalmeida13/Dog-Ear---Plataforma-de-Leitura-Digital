import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PublicationType } from '../Models/publication-type';
import { PublicationTypeDetail } from '../Models/publication-type-detail';
import { NewPublicationType } from '../Models/new-publication-type';

@Service()
export class PublicationTypeService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/PublicationTypes`;

  // US049 - só os tipos ativos podem ser escolhidos numa nova submissão (o CATALOGO_BE devolve todos)
  getActivePublicationTypes(): Observable<PublicationType[]> {
    return this.webApiClient.get<PublicationType[]>(this.theServerURL)
      .pipe(map(types => types.filter(t => t.isActive)));
  }

  // US049 - detalhe do tipo escolhido (unidade da extensão e formatos de ficheiro aceites)
  getPublicationTypeById(id: number): Observable<PublicationTypeDetail> {
    return this.webApiClient.get<PublicationTypeDetail>(`${this.theServerURL}/${id}`);
  }

  // US056 - todos os tipos de publicação (ativos e inativos)
  getAllPublicationTypes(): Observable<PublicationType[]> {
    return this.webApiClient.get<PublicationType[]>(this.theServerURL);
  }

  // US056 - registar um tipo de publicação (só o administrador: o token da sessão vai no pedido)
  createPublicationType(publicationType: NewPublicationType): Observable<PublicationTypeDetail> {
    return this.webApiClient.post<PublicationTypeDetail>(this.theServerURL, publicationType);
  }

  // US054 - alterar um tipo de publicação
  updatePublicationType(id: number, publicationType: NewPublicationType): Observable<PublicationTypeDetail> {
    return this.webApiClient.put<PublicationTypeDetail>(`${this.theServerURL}/${id}`, publicationType);
  }

  // US054 - ativar ou inativar um tipo de publicação
  setPublicationTypeStatus(id: number, isActive: boolean): Observable<PublicationTypeDetail> {
    return this.webApiClient.patch<PublicationTypeDetail>(`${this.theServerURL}/${id}`, { isActive });
  }
}
