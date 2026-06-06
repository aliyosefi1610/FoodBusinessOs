import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'fb-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="fb-stat-card">
      <span class="fb-stat-card__label">{{ label() }}</span>
      <strong class="fb-stat-card__value">{{ value() }}</strong>
      @if (description()) {
        <small>{{ description() }}</small>
      }
    </section>
  `,
  styles: [
    '.fb-stat-card{display:grid;gap:.25rem;padding:1rem;border:1px solid var(--fb-border);border-radius:8px;background:var(--fb-surface);color:var(--fb-text)}.fb-stat-card__label,small{color:var(--fb-text-muted)}.fb-stat-card__value{font-size:1.25rem}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbStatCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly description = input<string>();
}
