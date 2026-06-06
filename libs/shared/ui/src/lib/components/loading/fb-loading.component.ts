import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'fb-loading',
  standalone: true,
  imports: [CommonModule, ProgressSpinnerModule, TranslocoPipe],
  template: `
    <div class="fb-loading" role="status" [attr.aria-label]="labelKey() | transloco">
      <p-progressSpinner [style]="{ width: size(), height: size() }" />
      @if (showLabel()) {
        <span>{{ labelKey() | transloco }}</span>
      }
    </div>
  `,
  styles: ['.fb-loading{display:grid;place-items:center;gap:.75rem;min-height:8rem;color:var(--fb-text-muted)}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbLoadingComponent {
  readonly labelKey = input('sharedUi.states.loading');
  readonly showLabel = input(true);
  readonly size = input('2.5rem');
}
