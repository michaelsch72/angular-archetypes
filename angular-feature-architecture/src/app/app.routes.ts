import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', loadComponent: () => import('./features/products/products-list/products-list.component').then(c => c.ProductsListComponent) },
  { path: 'auth', loadComponent: () => import('./features/auth/auth-page.component').then(c => c.AuthPageComponent) }
];
