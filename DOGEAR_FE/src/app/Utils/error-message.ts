import { HttpErrorResponse } from '@angular/common/http';

// texto do erro devolvido pelos backends, para mostrar ao utilizador:
// LEITURA_BE -> { error: "..." }; validação celebrate -> { validation: { body: { message: "..." } } }; CATALOGO_BE -> "..."
export function errorMessage(e: HttpErrorResponse): string {
  if (e.status === 0) {
    return 'Não foi possível contactar o servidor.';
  }
  if (typeof e.error === 'string' && e.error) {
    return e.error;
  }
  if (e.error?.validation) {
    const first = Object.values(e.error.validation)[0] as { message: string };
    return first.message;
  }
  if (e.error?.error) {
    return e.error.error;
  }
  // US056/US057 - o CATALOGO_BE responde 401/403 sem texto
  if (e.status === 401) {
    return 'Tem de iniciar sessão para aceder a esta funcionalidade.';
  }
  if (e.status === 403) {
    return 'Não tem permissão para aceder a esta funcionalidade.';
  }
  return e.message;
}
