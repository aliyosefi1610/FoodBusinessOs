import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { BranchContextStore } from '@foodbusinessos/core/branch-context';
import { CurrentUserStore } from '@foodbusinessos/core/current-user';
import { I18nService } from '@foodbusinessos/core/i18n';
import { TenantContextStore } from '@foodbusinessos/core/tenant-context';
import { ThemeService, ThemeStore } from '@foodbusinessos/core/theme';
import {
  FbAvatarComponent,
  FbIconButtonComponent,
  FbLanguageSwitcherComponent,
  FbSearchBoxComponent,
  FbSelectComponent,
} from '@foodbusinessos/shared/ui';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'fb-shell-header',
  standalone: true,
  imports: [
    CommonModule,
    TranslocoPipe,
    FbAvatarComponent,
    FbIconButtonComponent,
    FbLanguageSwitcherComponent,
    FbSearchBoxComponent,
    FbSelectComponent,
  ],
  template: `
    <header class="shell-header">
      <div class="shell-header__brand">
        <fb-icon-button
          icon="pi pi-bars"
          [ariaLabel]="'shell.header.toggleSidebar' | transloco"
          (pressed)="sidebarToggle.emit()"
        />
        <div class="shell-header__logo" aria-hidden="true">FB</div>
        <div class="shell-header__title">
          <strong>{{ 'core.appName' | transloco }}</strong>
          <span>{{ tenant.tenant().plan }}</span>
        </div>
      </div>

      <div class="shell-header__search">
        <fb-search-box />
      </div>

      <div class="shell-header__context">
        <fb-select [options]="tenantOptions()" [value]="tenant.tenant().id" />
        <fb-select
          [options]="branchOptions()"
          [value]="branch.activeBranchId()"
          (valueChange)="branch.setActiveBranch($event ?? branch.activeBranchId())"
        />
      </div>

      <div class="shell-header__tools">
        <div class="shell-header__notification">
          <fb-icon-button
            icon="pi pi-bell"
            styleClass="shell-header__tool-button"
            [ariaLabel]="'shell.header.notifications' | transloco"
          />
        </div>
        <fb-icon-button
          [icon]="themeIcon()"
          styleClass="shell-header__tool-button"
          [ariaLabel]="themeLabelKey() | transloco"
          (pressed)="theme.toggleTheme()"
        />
        <fb-language-switcher (languageChanged)="i18n.setLanguage($event === 'fa' ? 'fa' : 'en')" />
        <div class="shell-header__user">
          <fb-avatar [label]="currentUser.user().initials" />
          <span>{{ currentUser.user().name }}</span>
        </div>
      </div>
    </header>
  `,
  styleUrl: './shell-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellHeaderComponent {
  readonly sidebarCollapsed = input(false);
  readonly sidebarToggle = output<void>();

  readonly theme = inject(ThemeService);
  readonly i18n = inject(I18nService);
  readonly tenant = inject(TenantContextStore);
  readonly branch = inject(BranchContextStore);
  readonly currentUser = inject(CurrentUserStore);
  private readonly themeStore = inject(ThemeStore);

  readonly tenantOptions = computed(() => [{ label: this.tenant.tenant().name, value: this.tenant.tenant().id }]);
  readonly branchOptions = computed(() => this.branch.branches().map((branch) => ({ label: branch.name, value: branch.id })));
  readonly themeIcon = computed(() => (this.themeStore.resolvedTheme() === 'dark' ? 'pi pi-sun' : 'pi pi-moon'));
  readonly themeLabelKey = computed(() => (this.themeStore.resolvedTheme() === 'dark' ? 'sharedUi.theme.light' : 'sharedUi.theme.dark'));
}
