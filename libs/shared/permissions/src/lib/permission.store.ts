import { computed, Injectable, signal } from '@angular/core';

export type FbPermission =
  | 'dashboard.view'
  | 'menu-engine.view'
  | 'inventory.view'
  | 'recipe-costing.view'
  | 'sales.view'
  | 'kitchen.view'
  | 'crm.view'
  | 'loyalty.view'
  | 'marketing.view'
  | 'accounting.view'
  | 'cash-flow.view'
  | 'branches.view'
  | 'franchise.view'
  | 'bi.view'
  | 'forecasting.view'
  | 'ai.view'
  | 'users.view'
  | 'roles.view'
  | 'permissions.view'
  | 'subscription.view';

@Injectable({ providedIn: 'root' })
export class PermissionStore {
  private readonly permissionsSignal = signal<ReadonlySet<FbPermission>>(
    new Set<FbPermission>([
      'dashboard.view',
      'menu-engine.view',
      'inventory.view',
      'recipe-costing.view',
      'sales.view',
      'kitchen.view',
      'crm.view',
      'loyalty.view',
      'marketing.view',
      'accounting.view',
      'cash-flow.view',
      'branches.view',
      'franchise.view',
      'bi.view',
      'forecasting.view',
      'ai.view',
      'users.view',
      'roles.view',
      'permissions.view',
      'subscription.view',
    ]),
  );

  readonly permissions = this.permissionsSignal.asReadonly();
  readonly permissionList = computed(() => Array.from(this.permissions()));

  can(permission: FbPermission): boolean {
    return this.permissions().has(permission);
  }

  canAny(permissions: readonly FbPermission[] = []): boolean {
    return permissions.length === 0 || permissions.some((permission) => this.can(permission));
  }

  canAll(permissions: readonly FbPermission[] = []): boolean {
    return permissions.every((permission) => this.can(permission));
  }

  setPermissions(permissions: readonly FbPermission[]): void {
    this.permissionsSignal.set(new Set(permissions));
  }
}

