import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './Utils/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),   // parâmetros do URL (ex.: :readerId) chegam aos componentes como input()
    provideHttpClient(withInterceptors([authInterceptor]))  // US056/US057 - envia o token em todos os pedidos
  ]
};
