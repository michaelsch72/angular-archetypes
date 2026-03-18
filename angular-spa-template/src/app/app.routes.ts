import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', loadComponent: () => import('./features/products/products').then(c => c.Products) },
  { path: 'auth', loadComponent: () => import('./features/auth/login/login.component').then(c => c.LoginComponent) }
];
