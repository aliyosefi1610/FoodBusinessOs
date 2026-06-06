import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'fb-card',
  standalone: true,
  imports: [CardModule],
  template: `
    <p-card [header]="title()" [subheader]="subtitle()" [styleClass]="styleClass()">
      <ng-content />
    </p-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbCardComponent {
  readonly title = input<string>();
  readonly subtitle = input<string>();
  readonly styleClass = input('fb-card');
}

