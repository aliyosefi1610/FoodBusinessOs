import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'fb-page',
  standalone: true,
  template: `
    <main class="fb-page" [class.fb-page--wide]="wide()" [class.fb-page--flush]="flush()">
      <ng-content />
    </main>
  `,
  styles: [
    ':host{display:block}.fb-page{width:100%;max-width:var(--fb-page-max-width,1440px);margin-inline:auto;padding:var(--fb-page-padding,1.5rem)}.fb-page--wide{max-width:none}.fb-page--flush{padding:0}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbPageComponent {
  readonly wide = input(false);
  readonly flush = input(false);
}

