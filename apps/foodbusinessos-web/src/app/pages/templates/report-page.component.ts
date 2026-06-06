import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FbFilterBarComponent, FbPageComponent, FbPageHeaderComponent, FbTableComponent } from '@foodbusinessos/shared/ui';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'fb-report-page',
  standalone: true,
  imports: [TranslocoPipe, FbFilterBarComponent, FbPageComponent, FbPageHeaderComponent, FbTableComponent],
  template: `
    <fb-page>
      <fb-page-header [title]="'templates.report.title' | transloco" [description]="'templates.report.description' | transloco" />
      <fb-filter-bar />
      <fb-table [rows]="[]" [columns]="[]" />
    </fb-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportPageComponent {}

