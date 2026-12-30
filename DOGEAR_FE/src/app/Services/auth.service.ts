import { Service, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Session } from '../Models/session';

const SESSION_KEY = 'dogear-session';

// US056/US057 - iniciar e terminar sessão; a sessão (com o token) fica guardada no browser
@Service()
export class AuthService {
  private readonly webApiClient = inject(HttpClient);
  private readonly theServerURL = `${environment.LEITURA_BE_URL}/api/auth`;

  readonly session = signal<Session | undefined>(this.loadSession());

  login(email: string, password: string): Observable<Session> {
    return this.webApiClient.post<Session>(`${this.theServerURL}/login`, { email, password }).pipe(
      tap(response => {
        localStorage.setItem(SESSION_KEY, JSON.stringify(response));
        this.session.set(response);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.session.set(undefined);
  }

  private loadSession(): Session | undefined {
    const saved = localStorage.getItem(SESSION_KEY);
    return saved ? JSON.parse(saved) : undefined;
  }
}
