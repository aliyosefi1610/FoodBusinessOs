import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'fb-kpi-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="fb-kpi-card">
      <div class="fb-kpi-card__meta">
        <span class="fb-kpi-card__label">{{ label() }}</span>
        @if (icon()) {
          <i [class]="icon()" aria-hidden="true"></i>
        }
      </div>
      <strong class="fb-kpi-card__value">{{ value() }}</strong>
      @if (trend()) {
        <span class="fb-kpi-card__trend">{{ trend() }}</span>
      }
    </section>
  `,
  styles: [
    '.fb-kpi-card{display:grid;gap:.5rem;padding:1rem;border:1px solid var(--fb-border);border-radius:8px;background:var(--fb-surface);color:var(--fb-text)}.fb-kpi-card__meta{display:flex;justify-content:space-between;color:var(--fb-text-muted)}.fb-kpi-card__value{font-size:1.75rem;line-height:1.1}.fb-kpi-card__trend{font-size:.875rem}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbKpiCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly trend = input<string>();
  readonly icon = input<string>();
}
