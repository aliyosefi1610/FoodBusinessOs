import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { FbFormControlBaseComponent } from '../../primitives';

@Component({
  selector: 'fb-number-input',
  standalone: true,
  imports: [FormsModule, InputNumberModule],
  template: `
    <label class="fb-field">
      @if (label()) {
        <span class="fb-field__label">{{ label() }}</span>
      }
      <p-inputNumber
        [ngModel]="controlValue()"
        (ngModelChange)="setControlValue($event)"
        (onBlur)="markControlTouched()"
        [placeholder]="placeholder()"
        [disabled]="controlDisabled()"
        [readonly]="controlReadonly()"
        [min]="min()"
        [max]="max()"
        [minFractionDigits]="minFractionDigits()"
        [maxFractionDigits]="maxFractionDigits()"
        [mode]="mode()"
        [currency]="currency()"
        [locale]="locale()"
        [showButtons]="showButtons()"
        [styleClass]="'fb-number-input'"
        [class.p-invalid]="controlInvalid()"
      />
      @if (controlInvalid() && controlError()) {
        <small class="fb-field__error">{{ controlError() }}</small>
      }
    </label>
  `,
  styles: [
    ':host{display:block}.fb-field{display:grid;gap:.45rem}.fb-field__label{color:var(--fb-text);font-size:.9rem;font-weight:700;line-height:1.6}.fb-field__error{color:var(--fb-danger);font-size:.8rem;line-height:1.6}:host ::ng-deep .fb-number-input{width:100%}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbNumberInputComponent extends FbFormControlBaseComponent<number | null> {
  readonly value = model<number | null>(null);
  readonly min = input<number>();
  readonly max = input<number>();
  readonly minFractionDigits = input<number>();
  readonly maxFractionDigits = input<number>();
  readonly mode = input<'decimal' | 'currency'>('decimal');
  readonly currency = input<string>();
  readonly locale = input<string>();
  readonly showButtons = input(false);
}
