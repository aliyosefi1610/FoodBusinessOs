import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FbBadgeComponent, FbIconButtonComponent } from '@foodbusinessos/shared/ui';
import { TranslocoPipe } from '@jsverse/transloco';
import { ShellNavigationService } from '../navigation/shell-navigation.service';
import { ShellNavigationItem } from '../navigation/shell-navigation.types';

@Component({
  selector: 'fb-shell-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslocoPipe, FbBadgeComponent, FbIconButtonComponent],
  template: `
    <nav class="shell-sidebar" [class.shell-sidebar--collapsed]="collapsed()" data-fb-sidebar>
      <div class="shell-sidebar__scroll">
        @for (item of navigation.items(); track item.id) {
          @if (item.children?.length) {
            <section class="shell-sidebar__group">
              <div class="shell-sidebar__group-header">
                <i [class]="item.icon" aria-hidden="true"></i>
                @if (!collapsed()) {
                  <span>{{ item.labelKey | transloco }}</span>
                  <fb-icon-button
                    icon="pi pi-angle-down"
                    [ariaLabel]="item.labelKey | transloco"
                    (pressed)="toggleGroup(item.id)"
                  />
                }
              </div>
              @if (isGroupOpen(item.id) && !collapsed()) {
                <div class="shell-sidebar__children">
                  @for (child of item.children; track child.id) {
                    <a
                      class="shell-sidebar__link"
                      [routerLink]="child.route"
                      routerLinkActive="shell-sidebar__link--active"
                    >
                      <i [class]="child.icon" aria-hidden="true"></i>
                      <span>{{ child.labelKey | transloco }}</span>
                      @if (child.badgeKey) {
                        <fb-badge [value]="child.badgeKey | transloco" severity="info" />
                      }
                    </a>
                  }
                </div>
              }
            </section>
          } @else {
            <a class="shell-sidebar__link" [routerLink]="item.route" routerLinkActive="shell-sidebar__link--active">
              <i [class]="item.icon" aria-hidden="true"></i>
              @if (!collapsed()) {
                <span>{{ item.labelKey | transloco }}</span>
              }
            </a>
          }
        }
      </div>
    </nav>
  `,
  styleUrl: './shell-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellSidebarComponent {
  readonly collapsed = input(false);
  readonly navigation = inject(ShellNavigationService);
  private readonly openGroups = signal<ReadonlySet<string>>(new Set(['operations', 'customers', 'finance']));

  isGroupOpen(id: string): boolean {
    return this.openGroups().has(id);
  }

  toggleGroup(id: string): void {
    const next = new Set(this.openGroups());
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.openGroups.set(next);
  }
}
