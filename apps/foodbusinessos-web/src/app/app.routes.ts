import { Routes } from '@angular/router';
import { shellAccessGuard } from './shell/navigation/shell-access.guard';

export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shell/app-shell/app-shell.component').then((module) => module.AppShellComponent),
    children: [
      {
        path: 'auth',
        loadComponent: () => import('./shell/layouts/auth-layout/auth-layout.component').then((module) => module.AuthLayoutComponent),
        children: [
          {
            path: 'login',
            loadComponent: () => import('./pages/auth/login/login-page.component').then((module) => module.LoginPageComponent),
            data: {
              breadcrumbKey: 'auth.login.title',
              titleKey: 'auth.login.title',
            },
          },
        ],
      },
      {
        path: '',
        loadComponent: () => import('./shell/layouts/main-layout/main-layout.component').then((module) => module.MainLayoutComponent),
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'dashboard',
          },
          {
            path: 'dashboard',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/dashboard/dashboard-page.component').then((module) => module.DashboardPageComponent),
            data: {
              breadcrumbKey: 'dashboard.title',
              moduleId: 'dashboard',
              permissions: ['dashboard.view'],
              featureFlags: ['dashboard.enabled'],
            },
          },
          {
            path: 'menu-engine/categories',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.menuEngine.categories.title',
              titleKey: 'pages.menuEngine.categories.title',
              descriptionKey: 'pages.menuEngine.categories.description',
              moduleId: 'menu-engine',
              permissions: ['menu-engine.view'],
              featureFlags: ['menu-engine.enabled'],
            },
          },
          {
            path: 'menu-engine/products',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.menuEngine.products.title',
              titleKey: 'pages.menuEngine.products.title',
              descriptionKey: 'pages.menuEngine.products.description',
              moduleId: 'menu-engine',
              permissions: ['menu-engine.view'],
              featureFlags: ['menu-engine.enabled'],
            },
          },
          {
            path: 'menu-engine/products/create',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/form-page.component').then((module) => module.FormPageComponent),
            data: {
              breadcrumbKey: 'pages.menuEngine.productCreate.title',
              titleKey: 'pages.menuEngine.productCreate.title',
              moduleId: 'menu-engine',
              permissions: ['menu-engine.view'],
              featureFlags: ['menu-engine.enabled'],
            },
          },
          {
            path: 'menu-engine/products/:id/edit',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/form-page.component').then((module) => module.FormPageComponent),
            data: {
              breadcrumbKey: 'pages.menuEngine.productEdit.title',
              titleKey: 'pages.menuEngine.productEdit.title',
              moduleId: 'menu-engine',
              permissions: ['menu-engine.view'],
              featureFlags: ['menu-engine.enabled'],
            },
          },
          {
            path: 'menu-engine/variants',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.menuEngine.variants.title',
              titleKey: 'pages.menuEngine.variants.title',
              descriptionKey: 'pages.menuEngine.variants.description',
              moduleId: 'menu-engine',
              permissions: ['menu-engine.view'],
              featureFlags: ['menu-engine.enabled'],
            },
          },
          {
            path: 'menu-engine/modifiers',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.menuEngine.modifiers.title',
              titleKey: 'pages.menuEngine.modifiers.title',
              descriptionKey: 'pages.menuEngine.modifiers.description',
              moduleId: 'menu-engine',
              permissions: ['menu-engine.view'],
              featureFlags: ['menu-engine.enabled'],
            },
          },
          {
            path: 'menu-engine/combos',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.menuEngine.combos.title',
              titleKey: 'pages.menuEngine.combos.title',
              descriptionKey: 'pages.menuEngine.combos.description',
              moduleId: 'menu-engine',
              permissions: ['menu-engine.view'],
              featureFlags: ['menu-engine.enabled'],
            },
          },
          {
            path: 'inventory/items',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.inventory.items.title',
              titleKey: 'pages.inventory.items.title',
              descriptionKey: 'pages.inventory.items.description',
              moduleId: 'inventory',
              permissions: ['inventory.view'],
              featureFlags: ['inventory.enabled'],
            },
          },
          {
            path: 'inventory/warehouses',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.inventory.warehouses.title',
              titleKey: 'pages.inventory.warehouses.title',
              descriptionKey: 'pages.inventory.warehouses.description',
              moduleId: 'inventory',
              permissions: ['inventory.view'],
              featureFlags: ['inventory.enabled'],
            },
          },
          {
            path: 'inventory/suppliers',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.inventory.suppliers.title',
              titleKey: 'pages.inventory.suppliers.title',
              descriptionKey: 'pages.inventory.suppliers.description',
              moduleId: 'inventory',
              permissions: ['inventory.view'],
              featureFlags: ['inventory.enabled'],
            },
          },
          {
            path: 'inventory/stock-receipts',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.inventory.stockReceipts.title',
              titleKey: 'pages.inventory.stockReceipts.title',
              descriptionKey: 'pages.inventory.stockReceipts.description',
              moduleId: 'inventory',
              permissions: ['inventory.view'],
              featureFlags: ['inventory.enabled'],
            },
          },
          {
            path: 'inventory/stock-adjustments',
            canMatch: [shellAccessGuard],
            loadComponent: () => import('./pages/templates/generic-list-page.component').then((module) => module.GenericListPageComponent),
            data: {
              breadcrumbKey: 'pages.inventory.stockAdjustments.title',
              titleKey: 'pages.inventory.stockAdjustments.title',
              descriptionKey: 'pages.inventory.stockAdjustments.description',
              moduleId: 'inventory',
              permissions: ['inventory.view'],
              featureFlags: ['inventory.enabled'],
            },
          },
          {
            path: '**',
            loadComponent: () => import('./pages/templates/details-page.component').then((module) => module.DetailsPageComponent),
            data: {
              breadcrumbKey: 'templates.details.title',
              titleKey: 'templates.details.title',
            },
          },
        ],
      },
    ],
  },
];
