import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'fb-avatar',
  standalone: true,
  imports: [AvatarModule],
  template: `
    <p-avatar
      [label]="label()"
      [image]="image()"
      [icon]="icon()"
      [shape]="shape()"
      [size]="size()"
      [styleClass]="'fb-avatar'"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbAvatarComponent {
  readonly label = input<string>();
  readonly image = input<string>();
  readonly icon = input<string>();
  readonly shape = input<'square' | 'circle'>('circle');
  readonly size = input<'normal' | 'large' | 'xlarge'>('normal');
}

