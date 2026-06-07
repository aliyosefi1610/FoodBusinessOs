import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { FbFormControlBaseComponent } from '../../primitives';

@Component({
  selector: 'fb-textarea',
  standalone: true,
  imports: [FormsModule, TextareaModule],
  template: `
    <label class="fb-field">
      @if (label()) {
        <span class="fb-field__label">{{ label() }}</span>
      }
      <textarea
        pTextarea
        [ngModel]="controlValue()"
        (ngModelChange)="setControlValue($event)"
        (blur)="markControlTouched()"
        [placeholder]="placeholder()"
        [disabled]="controlDisabled()"
        [readonly]="controlReadonly()"
        [rows]="rows()"
        [autoResize]="autoResize()"
        [attr.aria-label]="ariaLabel() || label()"
        [class.p-invalid]="controlInvalid()"
        class="fb-textarea"
      ></textarea>
      @if (controlInvalid() && controlError()) {
        <small class="fb-field__error">{{ controlError() }}</small>
      }
    </label>
  `,
  styles: [
    ':host{display:block}.fb-field{display:grid;gap:.45rem}.fb-field__label{color:var(--fb-text);font-size:.9rem;font-weight:700;line-height:1.6}.fb-field__error{color:var(--fb-danger);font-size:.8rem;line-height:1.6}.fb-textarea{width:100%;resize:vertical}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbTextareaComponent extends FbFormControlBaseComponent<string> {
  readonly value = model<string>('');
  readonly rows = input(4);
  readonly autoResize = input(true);
}
