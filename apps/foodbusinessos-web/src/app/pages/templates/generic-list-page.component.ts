import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { I18nService } from '@foodbusinessos/core/i18n';
import {
  FbButtonComponent,
  FbEmptyStateComponent,
  FbErrorStateComponent,
  FbFilterBarComponent,
  FbLoadingComponent,
  FbPageComponent,
  FbPageHeaderComponent,
  FbSearchBoxComponent,
  FbTableColumn,
  FbTableComponent,
} from '@foodbusinessos/shared/ui';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

interface GenericRow extends Record<string, unknown> {
  name: string;
  status: string;
  updatedAt: string;
}

@Component({
  selector: 'fb-generic-list-page',
  standalone: true,
  imports: [
    CommonModule,
    TranslocoPipe,
    FbButtonComponent,
    FbEmptyStateComponent,
    FbErrorStateComponent,
    FbFilterBarComponent,
    FbLoadingComponent,
    FbPageComponent,
    FbPageHeaderComponent,
    FbSearchBoxComponent,
    FbTableComponent,
  ],
  template: `
    <fb-page>
      <fb-page-header [title]="titleKey() | transloco" [description]="descriptionKey() | transloco">
        <div fbPageHeaderActions>
          <fb-button [label]="'common.actions.create' | transloco" icon="pi pi-plus" />
        </div>
      </fb-page-header>

      <fb-filter-bar>
        <fb-search-box />
        <div fbFilterBarActions>
          <fb-button [label]="'common.actions.filter' | transloco" variant="outlined" icon="pi pi-filter" />
        </div>
      </fb-filter-bar>

      @if (loading()) {
        <fb-loading />
      }

      @if (error()) {
        <fb-error-state />
      }

      @if (!loading() && !error() && rows().length === 0) {
        <fb-empty-state />
      }

      @if (!loading() && !error() && rows().length) {
        <section class="list-page__table">
          <fb-table [rows]="rows()" [columns]="columns()" [paginator]="true" />
        </section>
      }
    </fb-page>
  `,
  styleUrl: './generic-list-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenericListPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly transloco = inject(TranslocoService);
  private readonly i18n = inject(I18nService);

  readonly loading = signal(false);
  readonly error = signal(false);
  readonly titleKey = computed(() => this.route.snapshot.data['titleKey'] as string);
  readonly descriptionKey = computed(() => this.route.snapshot.data['descriptionKey'] as string);
  readonly rows = computed<readonly GenericRow[]>(() => {
    this.i18n.language();
    return [
      { name: this.transloco.translate('common.sample.primaryRecord'), status: this.transloco.translate('common.status.active'), updatedAt: '2026-06-02' },
      { name: this.transloco.translate('common.sample.secondaryRecord'), status: this.transloco.translate('common.status.draft'), updatedAt: '2026-06-01' },
    ];
  });
  readonly columns = computed<readonly FbTableColumn<GenericRow>[]>(() => [
    { field: 'name', header: this.transloco.translate('common.fields.name') },
    { field: 'status', header: this.transloco.translate('common.fields.status') },
    { field: 'updatedAt', header: this.transloco.translate('common.fields.updatedAt') },
  ]);
}
