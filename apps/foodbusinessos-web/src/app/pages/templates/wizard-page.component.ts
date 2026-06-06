import { ChangeDetectionStrategy, Component } from '@angular/core';
import { I18nService } from '@foodbusinessos/core/i18n';
import { FbPageComponent, FbPageHeaderComponent, FbStepItem, FbStepperComponent } from '@foodbusinessos/shared/ui';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { computed, inject } from '@angular/core';

@Component({
  selector: 'fb-wizard-page',
  standalone: true,
  imports: [TranslocoPipe, FbPageComponent, FbPageHeaderComponent, FbStepperComponent],
  template: `
    <fb-page>
      <fb-page-header [title]="'templates.wizard.title' | transloco" [description]="'templates.wizard.description' | transloco" />
      <fb-stepper [steps]="steps()" [activeStep]="0" />
    </fb-page>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WizardPageComponent {
  private readonly i18n = inject(I18nService);
  private readonly transloco = inject(TranslocoService);

  readonly steps = computed<readonly FbStepItem[]>(() => {
    this.i18n.language();
    return [
      { id: 'basics', label: this.transloco.translate('templates.wizard.steps.basics') },
      { id: 'review', label: this.transloco.translate('templates.wizard.steps.review') },
    ];
  });
}
