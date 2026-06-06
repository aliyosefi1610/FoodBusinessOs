import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { FbButtonComponent } from '../button';

@Component({
  selector: 'fb-error-state',
  standalone: true,
  imports: [CommonModule, TranslocoPipe, FbButtonComponent],
  template: `
    <section class="fb-error-state" role="alert">
      <i [class]="icon()" aria-hidden="true"></i>
      <h2>{{ titleKey() | transloco }}</h2>
      @if (messageKey()) {
        <p>{{ messageKey()! | transloco }}</p>
      }
      @if (actionLabelKey()) {
        <fb-button [label]="actionLabelKey()! | transloco" severity="danger" (pressed)="action.emit()" />
      }
    </section>
  `,
  styles: [
    '.fb-error-state{display:grid;place-items:center;text-align:center;gap:.75rem;min-height:14rem;color:var(--fb-text)}.fb-error-state i{font-size:2rem;color:var(--fb-danger)}.fb-error-state h2,.fb-error-state p{margin:0}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbErrorStateComponent {
  readonly titleKey = input('sharedUi.states.errorTitle');
  readonly messageKey = input<string>();
  readonly icon = input('pi pi-exclamation-triangle');
  readonly actionLabelKey = input<string>();
  readonly action = output<void>();
}
