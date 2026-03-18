import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { ProductRepository } from './domain/repositories/product.repository';
import { ProductApiRepository } from './data/repositories/product-api.repository';
import { AuthRepository } from './domain/repositories/auth.repository';
import { AuthApiRepository } from './data/repositories/auth-api.repository';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: ProductRepository, useClass: ProductApiRepository },
    { provide: AuthRepository, useClass: AuthApiRepository }
  ]
};
