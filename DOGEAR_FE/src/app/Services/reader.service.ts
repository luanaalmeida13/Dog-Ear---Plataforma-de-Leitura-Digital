import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Reader } from '../Models/reader';

@Service()
export class ReaderService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  // US040 - registar-se como leitor (com a palavra-passe para iniciar sessão - US057)
  createReader(name: string, email: string, birthDate: string, password: string): Observable<Reader> {
    return this.webApiClient.post<Reader>(this.theServerURL, { name, email, birthDate, password });
  }

  // US041 + US057 - consultar os dados pessoais (o token da sessão vai no pedido)
  getReaderById(id: string): Observable<Reader> {
    return this.webApiClient.get<Reader>(`${this.theServerURL}/${id}`);
  }

  // US041 + US057 - alterar os dados pessoais; a palavra-passe só é enviada se o leitor escrever uma nova
  updateReader(id: string, name: string, email: string, birthDate: string, password: string): Observable<Reader> {
    const changes = password ? { name, email, birthDate, password } : { name, email, birthDate };
    return this.webApiClient.patch<Reader>(`${this.theServerURL}/${id}`, changes);
  }
}
