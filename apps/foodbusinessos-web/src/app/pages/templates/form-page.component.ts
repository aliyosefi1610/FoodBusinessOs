import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FbButtonComponent, FbCardComponent, FbInputComponent, FbPageComponent, FbPageHeaderComponent } from '@foodbusinessos/shared/ui';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'fb-form-page',
  standalone: true,
  imports: [TranslocoPipe, FbButtonComponent, FbCardComponent, FbInputComponent, FbPageComponent, FbPageHeaderComponent],
  template: `
    <fb-page>
      <fb-page-header [title]="titleKey() | transloco" [description]="'templates.form.description' | transloco" />
      <fb-card [title]="'templates.form.cardTitle' | transloco">
        <form class="form-page" data-fb-form>
          <fb-input [placeholder]="'common.fields.name' | transloco" />
          <fb-input [placeholder]="'common.fields.status' | transloco" />
          <fb-button [label]="'common.actions.save' | transloco" icon="pi pi-check" />
        </form>
      </fb-card>
    </fb-page>
  `,
  styleUrl: './form-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly titleKey = computed(() => this.route.snapshot.data['titleKey'] as string);
}
