import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { FbFormControlBaseComponent } from '../../primitives';

@Component({
  selector: 'fb-input',
  standalone: true,
  imports: [FormsModule, InputTextModule],
  template: `
    <label class="fb-field">
      @if (label()) {
        <span class="fb-field__label">{{ label() }}</span>
      }
      <input
        pInputText
        [ngModel]="controlValue()"
        (ngModelChange)="setControlValue($event)"
        (blur)="markControlTouched()"
        [type]="type()"
        [placeholder]="placeholder()"
        [disabled]="controlDisabled()"
        [readonly]="controlReadonly()"
        [attr.autocomplete]="autocomplete()"
        [attr.aria-label]="ariaLabel() || label()"
        [class.p-invalid]="controlInvalid()"
        class="fb-input"
      />
      @if (controlInvalid() && controlError()) {
        <small class="fb-field__error">{{ controlError() }}</small>
      }
    </label>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .fb-field {
        display: grid;
        gap: 0.45rem;
      }
      .fb-field__label {
        color: var(--fb-text);
        font-size: 0.9rem;
        font-weight: 700;
        line-height: 1.6;
      }
      .fb-input {
        width: 100%;
      }
      .fb-field__error {
        color: var(--fb-danger);
        font-size: 0.8rem;
        line-height: 1.6;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbInputComponent extends FbFormControlBaseComponent<string> {
  readonly value = model<string>('');
  readonly type = input<'text' | 'email' | 'tel' | 'url' | 'search'>('text');
  readonly autocomplete = input<string>();
}
