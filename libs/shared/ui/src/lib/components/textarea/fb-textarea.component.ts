import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'fb-textarea',
  standalone: true,
  imports: [FormsModule, TextareaModule],
  template: `
    <textarea
      pTextarea
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [readonly]="readonly()"
      [rows]="rows()"
      [autoResize]="autoResize()"
      [attr.aria-label]="ariaLabel() || label()"
      class="fb-textarea"
    ></textarea>
  `,
  styles: [':host{display:block}.fb-textarea{width:100%;resize:vertical}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbTextareaComponent {
  readonly value = model<string>('');
  readonly label = input<string>();
  readonly placeholder = input('');
  readonly rows = input(4);
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly autoResize = input(true);
  readonly ariaLabel = input<string>();
}

