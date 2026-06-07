import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { CurrentUserStore } from '@foodbusinessos/core/current-user';
import { TenantContextStore } from '@foodbusinessos/core/tenant-context';
import { ThemeService, ThemeStore } from '@foodbusinessos/core/theme';
import { FbIconButtonComponent, FbSearchBoxComponent } from '@foodbusinessos/shared/ui';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'fb-shell-header',
  standalone: true,
  imports: [
    CommonModule,
    TranslocoPipe,
    FbIconButtonComponent,
    FbSearchBoxComponent,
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
        <fb-search-box/>
      </div>

      <div class="shell-header__tools">
        <fb-icon-button
            [icon]="themeIcon()"
            styleClass="shell-header__tool-button"
            [ariaLabel]="''"
            (pressed)="theme.toggleTheme()"
        />
        <!-- Language switcher is intentionally hidden while Persian is the default app language. -->
        <!-- <fb-language-switcher (languageChanged)="i18n.setLanguage($event === 'fa' ? 'fa' : 'en')" /> -->
        <div class="shell-header__user">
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
  readonly tenant = inject(TenantContextStore);
  readonly currentUser = inject(CurrentUserStore);
  private readonly themeStore = inject(ThemeStore);

  readonly themeIcon = computed(() => (this.themeStore.resolvedTheme() === 'dark' ? 'pi pi-sun' : 'pi pi-moon'));
}
