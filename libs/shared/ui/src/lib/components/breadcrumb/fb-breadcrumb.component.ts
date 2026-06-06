import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { FbBreadcrumbItem } from '../../primitives';

@Component({
  selector: 'fb-breadcrumb',
  standalone: true,
  imports: [BreadcrumbModule],
  template: `<p-breadcrumb [model]="primeItems()" [home]="home()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbBreadcrumbComponent {
  readonly items = input<readonly FbBreadcrumbItem[]>([]);
  readonly home = input<{ icon: string; routerLink: string | unknown[] }>({ icon: 'pi pi-home', routerLink: '/' });

  protected readonly primeItems = computed(() =>
    this.items().map((item) => ({
      label: item.label,
      icon: item.icon,
      routerLink: item.routerLink,
      disabled: item.disabled,
    })),
  );
}

