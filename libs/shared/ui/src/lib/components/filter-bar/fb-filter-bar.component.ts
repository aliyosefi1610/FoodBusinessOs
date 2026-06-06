import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'fb-filter-bar',
  standalone: true,
  template: `
    <section class="fb-filter-bar">
      <ng-content />
      <div class="fb-filter-bar__actions">
        <ng-content select="[fbFilterBarActions]" />
      </div>
    </section>
  `,
  styles: [
    '.fb-filter-bar{display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap}.fb-filter-bar__actions{display:flex;align-items:center;gap:.5rem;margin-inline-start:auto}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbFilterBarComponent {}

