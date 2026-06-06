import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'fb-toast',
  standalone: true,
  imports: [ToastModule],
  template: `<p-toast [position]="position()" [key]="key()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbToastComponent {
  readonly position = input<'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'>(
    'top-right',
  );
  readonly key = input<string>();
}

