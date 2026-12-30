import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../Services/auth.service';

// US056/US057 - só deixa abrir a página a quem tem sessão iniciada com o papel indicado; senão vai para o login
// (é só para a navegação: quem protege mesmo os dados são as web APIs, que validam o token)
export function authGuard(role: string): CanActivateFn {
  return (route) => {
    const session = inject(AuthService).session();
    const router = inject(Router);

    if (session?.role !== role) {
      return router.createUrlTree(['/login']);
    }
    // US057 - o leitor só abre a sua própria área (o :readerId do URL tem de ser o seu)
    const readerId = route.paramMap.get('readerId');
    if (readerId && readerId !== session.id) {
      return router.createUrlTree(['/leitor', session.id, 'dados']);
    }
    return true;
  };
}
