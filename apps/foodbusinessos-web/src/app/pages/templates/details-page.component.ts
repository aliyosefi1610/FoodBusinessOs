import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FbCardComponent, FbEmptyStateComponent, FbPageComponent, FbPageHeaderComponent } from '@foodbusinessos/shared/ui';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'fb-details-page',
  standalone: true,
  imports: [TranslocoPipe, FbCardComponent, FbEmptyStateComponent, FbPageComponent, FbPageHeaderComponent],
  template: `
    <fb-page>
      <fb-page-header [title]="titleKey() | transloco" [description]="'templates.details.description' | transloco" />
      <fb-card [title]="'templates.details.cardTitle' | transloco">
        <fb-empty-state />
      </fb-card>
    </fb-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailsPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly titleKey = computed(() => this.route.snapshot.data['titleKey'] as string);
}

