import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FbBreadcrumbComponent, FbBreadcrumbItem } from '@foodbusinessos/shared/ui';
import { TranslocoService } from '@jsverse/transloco';
import { filter, merge } from 'rxjs';

@Component({
  selector: 'fb-shell-breadcrumbs',
  standalone: true,
  imports: [FbBreadcrumbComponent],
  template: `<fb-breadcrumb [items]="items()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellBreadcrumbsComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly transloco = inject(TranslocoService);
  private readonly destroyRef = inject(DestroyRef);

  readonly items = signal<readonly FbBreadcrumbItem[]>([]);

  constructor() {
    merge(
      this.router.events.pipe(filter((event) => event instanceof NavigationEnd)),
      this.transloco.langChanges$,
      this.transloco.events$,
    )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.updateBreadcrumbs());

    this.updateBreadcrumbs();
  }

  private updateBreadcrumbs(): void {
    const items: FbBreadcrumbItem[] = [];
    let current = this.route.root;

    while (current.firstChild) {
      current = current.firstChild;
      const key = current.snapshot.data['breadcrumbKey'] as string | undefined;
      const url = current.snapshot.pathFromRoot
        .flatMap((route) => route.url.map((segment) => segment.path))
        .filter(Boolean);

      if (key) {
        items.push({
          label: this.transloco.translate(key),
          routerLink: `/${url.join('/')}`,
        });
      }
    }

    this.items.set(items);
  }
}
