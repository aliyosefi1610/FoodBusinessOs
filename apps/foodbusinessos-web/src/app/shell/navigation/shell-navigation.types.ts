import { FbFeatureFlag } from '@foodbusinessos/core/feature-flags';
import { FbPermission } from '@foodbusinessos/shared/permissions';

export interface ShellNavigationItem {
  id: string;
  labelKey: string;
  icon: string;
  route?: string;
  badgeKey?: string;
  moduleId?: string;
  permissions?: readonly FbPermission[];
  featureFlags?: readonly FbFeatureFlag[];
  children?: readonly ShellNavigationItem[];
}

