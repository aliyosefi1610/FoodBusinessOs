import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'fb-skeleton',
  standalone: true,
  imports: [SkeletonModule],
  template: `<p-skeleton [width]="width()" [height]="height()" [shape]="shape()" [borderRadius]="borderRadius()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbSkeletonComponent {
  readonly width = input('100%');
  readonly height = input('1rem');
  readonly shape = input<'rectangle' | 'circle'>('rectangle');
  readonly borderRadius = input('6px');
}

