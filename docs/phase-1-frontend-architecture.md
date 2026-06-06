# Phase 1 - Frontend Architecture Design

## Scope

FoodBusinessOS is a SaaS ERP frontend platform for food businesses.

This phase is architecture-only.

- Do not generate Angular code.
- Do not scaffold Angular files.
- Do not create components.
- Do not directly implement Nx libraries.

## Tech Stack

- Angular 21+
- Nx 22+
- Standalone Components
- Angular Signals
- RxJS
- TypeScript Strict
- PrimeNG
- PrimeFlex
- PrimeIcons
- SCSS
- ESLint
- Prettier
- Jest
- Cypress
- Transloco

## Package Version Baseline

Latest npm versions checked on 2026-06-02:

| Package | Latest version |
| --- | ---: |
| `@angular/core` | `21.2.15` |
| `nx` | `22.7.5` |
| `primeng` | `21.1.8` |
| `primeflex` | `4.0.0` |
| `primeicons` | `7.0.0` |
| `typescript` | `6.0.3` |
| `eslint` | `10.4.1` |
| `prettier` | `3.8.3` |
| `jest` | `30.4.2` |
| `cypress` | `15.16.0` |
| `@jsverse/transloco` | `8.3.0` |
| `rxjs` | `7.8.2` |

Angular compatibility note:

- `@angular/compiler-cli@21.2.15` supports TypeScript `>=5.9 <6.1`.

## Core Product Requirements

- Multi Tenant
- Multi Branch
- RBAC Permission System
- Module Licensing
- Feature Flags
- SaaS Subscription
- Audit Logs
- Offline Ready POS
- Future AI Modules

## Critical UI Dependency Rule

PrimeNG must never be used directly inside business feature modules.

All PrimeNG components must be wrapped inside `shared/ui`.

Business modules may only consume FoodBusinessOS UI abstractions from `shared/ui`.

The application must be able to replace PrimeNG in the future without changing business modules.

```text
Business Features -> shared/ui -> PrimeNG
Business Features -X-> PrimeNG
```

## Nx Workspace Structure

Recommended future workspace structure:

```text
apps/
  foodbusinessos-web/
  foodbusinessos-pos/
  foodbusinessos-admin/

libs/
  shared/
  core/
  domain/
  features/
  shell/
  data-access/
  testing/
```

## Applications

### foodbusinessos-web

Main ERP SaaS application for tenant users.

### foodbusinessos-pos

POS application optimized for offline readiness, touch interactions, branch sessions, cashier workflows, and local sync.

### foodbusinessos-admin

SaaS platform administration application for tenant management, subscription management, billing visibility, and platform-level operations.

## Shared Libraries

```text
libs/shared/
  ui/
  layout/
  utils/
  types/
  constants/
  validators/
  pipes/
  directives/
  i18n/
  theme/
```

### shared/ui

The only allowed place for direct PrimeNG usage.

Responsibilities:

- Wrap PrimeNG components.
- Expose FoodBusinessOS design system components.
- Hide vendor-specific APIs from feature modules.
- Provide stable component contracts.
- Make future UI vendor replacement possible.

Conceptual component groups:

- Buttons
- Inputs
- Selects
- Tables
- Dialogs
- Toasts
- Menus
- Date pickers
- Form fields
- Data grids
- Empty states
- Loading states

### shared/layout

Reusable layout primitives:

- App header
- Sidebar
- Breadcrumb
- Page container
- Section header
- Empty state
- Error state
- Loading state

### shared/utils

Reusable utility functions without business ownership.

Examples:

- Date helpers
- Number helpers
- Formatting helpers
- Storage helpers
- Object helpers

### shared/types

Platform-wide generic TypeScript types.

### shared/validators

Reusable form validators.

### shared/i18n

Shared Transloco configuration helpers, supported locales, language metadata, and common translation conventions.

### shared/theme

Design tokens, SCSS variables, CSS custom properties, and theme contracts.

## Core Libraries

```text
libs/core/
  auth/
  authorization/
  tenant/
  branch/
  config/
  http/
  router/
  feature-flags/
  licensing/
  subscription/
  audit/
  error-handling/
  logging/
  storage/
  sync/
```

### core/auth

Central authentication ownership:

- Login
- Logout
- Refresh token
- Session restoration
- Current identity state
- Auth guards
- Auth interceptor coordination

Authentication does not decide permissions.

### core/authorization

Central RBAC ownership:

- Role resolution
- Permission checks
- Route guards
- Action-level access checks
- UI visibility helpers

Authorization should support:

- Tenant-level access
- Branch-level access
- Module-level access
- Feature-level access
- Action-level access

### core/tenant

Tenant context ownership:

- Current tenant
- Tenant slug
- Tenant settings
- Tenant locale
- Tenant timezone
- Tenant subscription scope

### core/branch

Branch context ownership:

- Current branch
- Accessible branches
- Branch switching
- Branch-scoped permissions
- Branch-scoped data loading

### core/feature-flags

Feature flag ownership:

- Global flags
- Tenant flags
- User flags
- Branch flags
- Experiment flags
- AI beta flags

### core/licensing

Module licensing ownership:

- Licensed modules
- Disabled modules
- Upgrade prompts
- Route access by license
- Menu visibility by license

### core/subscription

SaaS subscription ownership:

- Plan
- Trial state
- Expiration
- Grace period
- Usage limits
- Blocked states

### core/http

HTTP infrastructure:

- Interceptors
- Auth token injection
- Tenant headers
- Branch headers
- Error normalization
- API versioning
- Retry policies

### core/audit

Frontend audit event coordination:

- Important user actions
- Correlation id
- Sensitive operation metadata
- Audit API integration

### core/storage

Storage abstraction:

- Local storage
- Session storage
- IndexedDB
- Secure local cache where needed

### core/sync

Offline and sync infrastructure, especially for POS:

- Sync queue
- Retry strategy
- Conflict handling
- Online/offline status
- Background sync

## Domain Libraries

Domain libraries should follow bounded contexts, not pages.

```text
libs/domain/
  identity/
  tenants/
  branches/
  users/
  roles/
  inventory/
  purchasing/
  sales/
  pos/
  menu/
  recipes/
  accounting/
  reporting/
  crm/
  suppliers/
  customers/
  audit-logs/
  billing/
  ai/
```

Recommended internal domain structure:

```text
domain/{name}/
  models/
  contracts/
  data-access/
  state/
  rules/
```

## Feature Libraries

Feature libraries own screens and workflows.

```text
libs/features/
  auth/
  dashboard/
  tenant-settings/
  branch-management/
  user-management/
  role-management/
  inventory/
  purchasing/
  sales/
  pos/
  menu-management/
  recipes/
  reports/
  audit-logs/
  billing/
  ai-assistant/
```

Feature libraries may depend on:

- Related domain libraries
- Allowed core libraries
- `shared/ui`
- `shared/layout`
- `shared/utils`

Feature libraries must not:

- Import PrimeNG directly.
- Import another feature library directly.
- Own cross-cutting tenant, branch, auth, license, or permission logic.
- Store shared business rules inside components.

## Application Shell

```text
libs/shell/
  web-shell/
  pos-shell/
  admin-shell/
```

### web-shell

Main ERP layout:

- Sidebar
- Topbar
- Tenant switcher
- Branch switcher
- User menu
- Notifications
- Breadcrumbs
- Main router outlet

### pos-shell

POS layout:

- Offline indicator
- Sync status
- Cashier context
- Branch session context
- Touch-friendly navigation

### admin-shell

Platform admin layout:

- Tenant management
- Subscription management
- Billing overview
- System audit
- Platform settings

## Authentication Strategy

Authentication belongs to `core/auth`.

Recommended approach:

- Token-based authentication
- Refresh token support
- Session restoration at app bootstrap
- Identity state exposed through Angular Signals
- API flows handled with RxJS
- Auth guards at route level
- Auth interceptor for token injection

Authentication and authorization must remain separate concerns.

## Authorization Strategy

Permissions should use a clear naming convention:

```text
inventory.product.view
inventory.product.create
inventory.product.update
inventory.product.delete
pos.order.refund
reports.sales.export
```

Authorization applies to:

- Routes
- Menus
- Pages
- Components
- Buttons
- Actions

The frontend improves UX, but the backend remains the final enforcement layer.

## Feature Flags Strategy

Feature flags belong to `core/feature-flags`.

Feature flags control availability in a specific context.

Licensing, feature flags, and permissions are different:

```text
License = customer has paid for or owns the module
Feature Flag = capability is enabled for this context
Permission = user can perform the action
```

## Module Licensing Strategy

Licensing belongs to `core/licensing`.

Example licensed modules:

- Inventory
- POS
- Accounting
- Reports
- AI Assistant
- Multi Branch
- Advanced Audit

Licensing affects:

- Route activation
- Sidebar visibility
- Dashboard widgets
- Feature access
- Upgrade prompts
- Blocked states

## Routing Strategy

Routing should be lazy and feature-based.

Conceptual route groups:

```text
/public
/auth
/app
/app/:tenant
/app/:tenant/:branch
/admin
/pos
```

Example future routes:

```text
/auth/login
/app/dashboard
/app/inventory/products
/app/purchasing/orders
/app/sales/invoices
/app/reports/sales
/app/settings/users
/app/settings/roles
/pos/sell
/pos/orders
/admin/tenants
/admin/subscriptions
```

Route metadata should support:

- Required authentication
- Required permissions
- Required license
- Required feature flags
- Layout
- Breadcrumb

Recommended guards:

- AuthGuard
- TenantGuard
- BranchGuard
- PermissionGuard
- LicenseGuard
- FeatureFlagGuard
- SubscriptionGuard

## State Management Strategy

Use Angular Signals and RxJS together with clear ownership.

### Signals

Best for:

- Local UI state
- Current user
- Current tenant
- Current branch
- Permissions snapshot
- Theme
- Locale
- Direction

### RxJS

Best for:

- HTTP flows
- WebSocket streams
- Sync queues
- Retry workflows
- Async orchestration

### State Ownership

Global app state belongs in core:

- Auth user
- Tenant
- Branch
- Permissions
- Licenses
- Feature flags
- Locale
- Theme
- Direction

Domain state belongs in domain libraries:

- Inventory products
- POS cart
- Sales orders
- Report filters
- Users
- Roles

Feature UI state belongs close to the feature:

- Dialog state
- Selected rows
- Filters
- Pagination
- Side panels
- Loading state

## Design System Strategy

`shared/ui` is the FoodBusinessOS design system.

PrimeNG is only an internal adapter.

Feature modules consume FoodBusinessOS UI abstractions, not PrimeNG.

The design system should provide:

- UI components
- Form components
- Data display components
- Feedback components
- Overlay components
- Navigation components
- Design tokens
- Accessibility rules
- RTL support
- Density modes
- POS touch mode

## Theme Strategy

Theme ownership belongs to `shared/theme` and runtime configuration belongs to core.

Required theme capabilities:

- Light theme
- Dark theme
- Tenant branding
- Tenant primary color
- Tenant logo
- POS high contrast mode
- Density modes
- SCSS tokens
- CSS custom properties

Features must use semantic tokens instead of hard-coded visual values.

Examples:

```text
--color-surface
--color-primary
--color-danger
--color-success
--spacing-md
--radius-sm
```

## Transloco Strategy

Transloco should be modular and lazy-loaded by feature or domain.

Recommended structure:

```text
shared/i18n
domain/*/i18n
features/*/i18n
```

Initial languages:

- Persian
- English

Future language:

- Arabic

Principles:

- No hard-coded user-facing strings in components.
- Feature-level translations should be lazy-loaded.
- Translation keys should be domain-oriented.
- Tenant default locale should be supported.
- User preferred locale should override tenant default when allowed.
- Fallback language should be configured.

## RTL and LTR Strategy

Direction belongs to core runtime state.

Direction sources:

- Selected language
- Tenant default locale
- User preference

Rules:

- Persian is RTL.
- Arabic is RTL.
- English is LTR.
- PrimeNG direction handling must stay behind `shared/ui` and `shared/theme`.
- Feature modules should use logical CSS properties.

Recommended CSS direction conventions:

```text
margin-inline-start
margin-inline-end
padding-inline
border-inline
```

Avoid direct `left` and `right` unless absolutely necessary.

## Dependency Boundaries

Allowed dependency flow:

```text
apps -> shell
apps -> core
apps -> features
apps -> shared

shell -> core
shell -> shared
shell -> feature routes

features -> domain
features -> core
features -> shared/ui
features -> shared/layout
features -> shared/utils

domain -> core/http
domain -> shared/types
domain -> shared/utils

shared/ui -> PrimeNG
shared/ui -> PrimeIcons
shared/ui -> PrimeFlex
```

Forbidden dependency flow:

```text
features -X-> PrimeNG
domain -X-> PrimeNG
core -X-> PrimeNG
domain -X-> shared/ui
shared -X-> domain
core -X-> features
features -X-> features
```

## Nx Boundary Tags

Recommended tags:

```text
type:app
type:shell
type:feature
type:domain
type:data-access
type:core
type:shared-ui
type:shared-util

scope:auth
scope:inventory
scope:pos
scope:sales
scope:tenant
scope:branch
scope:admin
scope:shared
```

Boundary rules should enforce:

- Feature libraries cannot import PrimeNG.
- Domain libraries cannot import UI libraries.
- Shared libraries cannot import domain libraries.
- Core libraries cannot import feature libraries.
- Features cannot import other features directly.

## Testing Strategy

### Jest

Use for:

- Services
- Guards
- Facades
- Mappers
- Permission logic
- Feature flag logic
- License logic
- Domain rules

### Cypress

Use for:

- Authentication flows
- Tenant switching
- Branch switching
- Permission-based UI
- POS offline scenarios
- Critical ERP workflows
- Subscription and license blocked states

### shared/ui Tests

The wrapper components must be tested as stable contracts.

These tests protect business modules from future PrimeNG replacement.

## Offline Ready POS Strategy

POS requires dedicated architecture.

Required capabilities:

- Local product catalog cache
- Local price cache
- Cart persistence
- Offline order queue
- Sync after reconnect
- Conflict detection
- Payment status handling
- Branch/session binding
- Cashier permission validation
- Audit trail for offline actions

POS must not require backend availability for every operation.

## Future AI Modules Strategy

AI should be modeled as an independent domain.

```text
domain/ai
features/ai-assistant
features/ai-insights
features/ai-forecasting
```

AI modules must be controlled by:

- Licensing
- Feature flags
- Permissions
- Tenant policy
- Audit logs
- Data access rules

AI features should not directly depend on all business domains.

Prefer contracts, query APIs, or event-driven integration.

## Final Architecture Principle

Business features depend on FoodBusinessOS abstractions, not vendor libraries.

PrimeNG is an implementation detail.

Multi Tenant, Multi Branch, RBAC, Licensing, Subscription, Feature Flags, Audit, Sync, Theme, Direction, and Transloco strategy must be centralized in core/shared architecture instead of being duplicated across feature modules.
