import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Genre } from '../Models/genre';

@Service()
export class GenreService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.CATALOGO_BE_URL}/api/Genres`;

  // US049 - só os géneros ativos podem ser escolhidos numa nova submissão (o CATALOGO_BE devolve todos)
  getActiveGenres(): Observable<Genre[]> {
    return this.webApiClient.get<Genre[]>(this.theServerURL)
      .pipe(map(genres => genres.filter(g => g.isActive)));
  }

  // US054 - todos os géneros (ativos e inativos)
  getAllGenres(): Observable<Genre[]> {
    return this.webApiClient.get<Genre[]>(this.theServerURL);
  }

  // US054 - registar um género (a designação é única)
  createGenre(designation: string): Observable<Genre> {
    return this.webApiClient.post<Genre>(this.theServerURL, { designation });
  }

  // US054 - alterar a designação de um género
  renameGenre(id: number, designation: string): Observable<Genre> {
    return this.webApiClient.put<Genre>(`${this.theServerURL}/${id}`, { designation });
  }

  // US054 - ativar ou inativar um género (um género inativo não pode ser usado em novas submissões)
  setGenreStatus(id: number, isActive: boolean): Observable<Genre> {
    return this.webApiClient.patch<Genre>(`${this.theServerURL}/${id}`, { isActive });
  }

  // US054 - eliminar um género (só se não estiver associado a publicações; senão, 409)
  deleteGenre(id: number): Observable<void> {
    return this.webApiClient.delete<void>(`${this.theServerURL}/${id}`);
  }
}
