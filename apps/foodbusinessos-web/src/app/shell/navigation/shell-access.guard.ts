import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, UrlSegment } from '@angular/router';
import { FeatureFlagStore, FbFeatureFlag } from '@foodbusinessos/core/feature-flags';
import { TenantContextStore } from '@foodbusinessos/core/tenant-context';
import { FbPermission, PermissionStore } from '@foodbusinessos/shared/permissions';

export const shellAccessGuard: CanMatchFn = (route: Route, _segments: UrlSegment[]) => {
  const permissions = inject(PermissionStore);
  const featureFlags = inject(FeatureFlagStore);
  const tenant = inject(TenantContextStore);
  const router = inject(Router);

  const requiredPermissions = (route.data?.['permissions'] ?? []) as readonly FbPermission[];
  const requiredFlags = (route.data?.['featureFlags'] ?? []) as readonly FbFeatureFlag[];
  const moduleId = route.data?.['moduleId'] as string | undefined;

  const allowed =
    permissions.canAll(requiredPermissions) &&
    featureFlags.areEnabled(requiredFlags) &&
    (!moduleId || tenant.hasModule(moduleId));

  return allowed ? true : router.createUrlTree(['/dashboard']);
};

