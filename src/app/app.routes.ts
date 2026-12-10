
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/products/product-list.component')
      .then(m => m.ProductListComponent)
  },
  {
    path: 'products/:id',
    loadComponent: () => import('./features/products/product-detail.component')
      .then(m => m.ProductDetailComponent)
  },
  {
    path: 'register',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/register/product-register.component')
      .then(m => m.ProductRegisterComponent)
  },
  {
    path: 'crear-cuenta',
    loadComponent: () => import('./features/auth/customer-register.component')
      .then(m => m.CustomerRegisterComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login.component')
      .then(m => m.LoginComponent)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/profile.component')
      .then(m => m.ProfileComponent)
  },
  {
    path: 'performance',
    canActivate: [authGuard],
    loadComponent: () => import('./features/performance/performance.component')
      .then(m => m.PerformanceComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
