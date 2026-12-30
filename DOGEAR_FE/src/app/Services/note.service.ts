import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Note } from '../Models/note';

@Service()
export class NoteService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/readers`;

  private notesURL(readerId: string, publicationId: number): string {
    return `${this.theServerURL}/${readerId}/publications/${publicationId}/notes`;
  }

  // US047 - notas da publicação, ordenadas por posição
  getNotes(readerId: string, publicationId: number): Observable<Note[]> {
    return this.webApiClient.get<Note[]>(this.notesURL(readerId, publicationId));
  }

  // US047 - criar nota: associada a um destaque (se for indicado) ou à posição
  createNote(readerId: string, publicationId: number, text: string, highlightId: string, position: number): Observable<Note> {
    const body = highlightId ? { text, highlightId } : { text, position };
    return this.webApiClient.post<Note>(this.notesURL(readerId, publicationId), body);
  }

  // US047 - eliminar nota
  deleteNote(readerId: string, publicationId: number, id: string): Observable<void> {
    return this.webApiClient.delete<void>(`${this.notesURL(readerId, publicationId)}/${id}`);
  }
}