import { Injectable, signal } from '@angular/core';

export interface FbTenantContext {
  id: string;
  name: string;
  plan: string;
  activeModules: readonly string[];
}

@Injectable({ providedIn: 'root' })
export class TenantContextStore {
  private readonly tenantSignal = signal<FbTenantContext>({
    id: 'tenant-foodbusinessos-demo',
    name: 'FoodBusinessOS Demo',
    plan: 'Enterprise',
    activeModules: [
      'dashboard',
      'menu-engine',
      'inventory',
      'recipe-costing',
      'sales',
      'kitchen',
      'crm',
      'loyalty',
      'marketing',
      'accounting',
      'cash-flow',
      'branches',
      'franchise',
      'bi',
      'forecasting',
      'ai',
      'users',
      'roles',
      'permissions',
      'subscription',
    ],
  });

  readonly tenant = this.tenantSignal.asReadonly();

  hasModule(moduleId: string): boolean {
    return this.tenant().activeModules.includes(moduleId);
  }

  setTenant(tenant: FbTenantContext): void {
    this.tenantSignal.set(tenant);
  }
}

