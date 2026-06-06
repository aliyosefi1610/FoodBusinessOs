import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FbDrawerComponent } from '@foodbusinessos/shared/ui';
import { TranslocoPipe } from '@jsverse/transloco';
import { ShellBreadcrumbsComponent } from '../../breadcrumbs/shell-breadcrumbs.component';
import { ShellFooterComponent } from '../../footer/shell-footer.component';
import { ShellHeaderComponent } from '../../header/shell-header.component';
import { ShellSidebarComponent } from '../../sidebar/shell-sidebar.component';

@Component({
  selector: 'fb-main-layout',
  standalone: true,
  imports: [RouterOutlet, TranslocoPipe, FbDrawerComponent, ShellBreadcrumbsComponent, ShellFooterComponent, ShellHeaderComponent, ShellSidebarComponent],
  template: `
    <div class="main-layout">
      <fb-shell-header [sidebarCollapsed]="sidebarCollapsed()" (sidebarToggle)="toggleSidebar()" />

      <div class="main-layout__body">
        <aside class="main-layout__sidebar">
          <fb-shell-sidebar [collapsed]="sidebarCollapsed()" />
        </aside>

        <section class="main-layout__content">
          <fb-shell-breadcrumbs />
          <router-outlet />
        </section>
      </div>

      <fb-shell-footer />

      <fb-drawer
        class="main-layout__mobile-drawer"
        [visible]="mobileSidebarOpen()"
        (visibleChange)="mobileSidebarOpen.set($event)"
        [title]="'core.appName' | transloco"
      >
        <fb-shell-sidebar />
      </fb-drawer>
    </div>
  `,
  styleUrl: './main-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {
  readonly sidebarCollapsed = signal(false);
  readonly mobileSidebarOpen = signal(false);

  toggleSidebar(): void {
    if (matchMedia('(max-width: 720px)').matches) {
      this.mobileSidebarOpen.set(true);
      return;
    }

    this.sidebarCollapsed.update((value) => !value);
  }
}
