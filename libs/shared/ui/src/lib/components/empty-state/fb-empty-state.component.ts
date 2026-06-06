import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { FbButtonComponent } from '../button';

@Component({
  selector: 'fb-empty-state',
  standalone: true,
  imports: [CommonModule, TranslocoPipe, FbButtonComponent],
  template: `
    <section class="fb-empty-state">
      <i [class]="icon()" aria-hidden="true"></i>
      <h2>{{ titleKey() | transloco }}</h2>
      @if (messageKey()) {
        <p>{{ messageKey()! | transloco }}</p>
      }
      @if (actionLabelKey()) {
        <fb-button [label]="actionLabelKey()! | transloco" (pressed)="action.emit()" />
      }
    </section>
  `,
  styles: [
    '.fb-empty-state{display:grid;place-items:center;text-align:center;gap:.75rem;min-height:14rem;color:var(--fb-text)}.fb-empty-state i{font-size:2rem;color:var(--fb-text-muted)}.fb-empty-state h2,.fb-empty-state p{margin:0}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbEmptyStateComponent {
  readonly titleKey = input('sharedUi.states.emptyTitle');
  readonly messageKey = input<string>();
  readonly icon = input('pi pi-inbox');
  readonly actionLabelKey = input<string>();
  readonly action = output<void>();
}
