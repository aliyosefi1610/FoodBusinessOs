import { computed, inject, Injectable } from '@angular/core';
import { FeatureFlagStore } from '@foodbusinessos/core/feature-flags';
import { TenantContextStore } from '@foodbusinessos/core/tenant-context';
import { PermissionStore } from '@foodbusinessos/shared/permissions';
import { SHELL_NAVIGATION } from './shell-navigation.config';
import { ShellNavigationItem } from './shell-navigation.types';

@Injectable({ providedIn: 'root' })
export class ShellNavigationService {
  private readonly permissions = inject(PermissionStore);
  private readonly featureFlags = inject(FeatureFlagStore);
  private readonly tenantContext = inject(TenantContextStore);

  readonly items = computed(() => this.filterItems(SHELL_NAVIGATION));

  private filterItems(items: readonly ShellNavigationItem[]): readonly ShellNavigationItem[] {
    return items
      .map((item) => {
        const children = item.children ? this.filterItems(item.children) : undefined;
        return { ...item, children };
      })
      .filter((item) => this.isVisible(item));
  }

  private isVisible(item: ShellNavigationItem): boolean {
    const childrenVisible = Boolean(item.children?.length);
    const moduleVisible = !item.moduleId || this.tenantContext.hasModule(item.moduleId);
    const permissionsVisible = this.permissions.canAll(item.permissions);
    const flagsVisible = this.featureFlags.areEnabled(item.featureFlags);

    return childrenVisible || (moduleVisible && permissionsVisible && flagsVisible);
  }
}

