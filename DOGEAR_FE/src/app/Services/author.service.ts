import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Author } from '../Models/author';

@Service()
export class AuthorService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/Authors`;

  // US049 - pesquisar autores por parte do nome (sem distinguir maiúsculas)
  searchAuthorsByName(name: string): Observable<Author[]> {
    return this.webApiClient.get<Author[]>(`${this.theServerURL}/search/${encodeURIComponent(name.trim())}`);
  }

  // US049 - criar um autor que ainda não existe (409 se já existir um com o mesmo nome)
  createAuthor(name: string): Observable<Author> {
    return this.webApiClient.post<Author>(this.theServerURL, { name });
  }
}
