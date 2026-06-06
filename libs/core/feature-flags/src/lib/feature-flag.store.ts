import { Injectable, signal } from '@angular/core';

export type FbFeatureFlag =
  | 'dashboard.enabled'
  | 'menu-engine.enabled'
  | 'inventory.enabled'
  | 'recipe-costing.enabled'
  | 'sales.enabled'
  | 'kitchen.enabled'
  | 'crm.enabled'
  | 'loyalty.enabled'
  | 'marketing.enabled'
  | 'accounting.enabled'
  | 'cash-flow.enabled'
  | 'branches.enabled'
  | 'franchise.enabled'
  | 'bi.enabled'
  | 'forecasting.enabled'
  | 'ai.enabled'
  | 'users.enabled'
  | 'roles.enabled'
  | 'permissions.enabled'
  | 'subscription.enabled';

@Injectable({ providedIn: 'root' })
export class FeatureFlagStore {
  private readonly flagsSignal = signal<ReadonlySet<FbFeatureFlag>>(
    new Set<FbFeatureFlag>([
      'dashboard.enabled',
      'menu-engine.enabled',
      'inventory.enabled',
      'recipe-costing.enabled',
      'sales.enabled',
      'kitchen.enabled',
      'crm.enabled',
      'loyalty.enabled',
      'marketing.enabled',
      'accounting.enabled',
      'cash-flow.enabled',
      'branches.enabled',
      'franchise.enabled',
      'bi.enabled',
      'forecasting.enabled',
      'ai.enabled',
      'users.enabled',
      'roles.enabled',
      'permissions.enabled',
      'subscription.enabled',
    ]),
  );

  readonly flags = this.flagsSignal.asReadonly();

  isEnabled(flag: FbFeatureFlag): boolean {
    return this.flags().has(flag);
  }

  areEnabled(flags: readonly FbFeatureFlag[] = []): boolean {
    return flags.every((flag) => this.isEnabled(flag));
  }

  setFlags(flags: readonly FbFeatureFlag[]): void {
    this.flagsSignal.set(new Set(flags));
  }
}

