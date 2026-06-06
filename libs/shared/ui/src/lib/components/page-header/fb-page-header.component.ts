import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'fb-page-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="fb-page-header">
      <div class="fb-page-header__content">
        @if (eyebrow()) {
          <p class="fb-page-header__eyebrow">{{ eyebrow() }}</p>
        }
        <h1 class="fb-page-header__title">{{ title() }}</h1>
        @if (description()) {
          <p class="fb-page-header__description">{{ description() }}</p>
        }
      </div>
      <div class="fb-page-header__actions">
        <ng-content select="[fbPageHeaderActions]" />
      </div>
    </header>
  `,
  styles: [
    '.fb-page-header{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-block-end:1.5rem;color:var(--fb-text)}.fb-page-header__title{margin:0;font-size:1.5rem;line-height:1.25}.fb-page-header__eyebrow,.fb-page-header__description{margin:0;color:var(--fb-text-muted)}.fb-page-header__actions{display:flex;align-items:center;gap:.5rem}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbPageHeaderComponent {
  readonly title = input.required<string>();
  readonly eyebrow = input<string>();
  readonly description = input<string>();
}
