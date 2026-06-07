import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';
import { FbFormControlBaseComponent, FbSelectOption } from '../../primitives';

@Component({
  selector: 'fb-multi-select',
  standalone: true,
  imports: [FormsModule, MultiSelectModule],
  template: `
    <label class="fb-field">
      @if (label()) {
        <span class="fb-field__label">{{ label() }}</span>
      }
      <p-multiselect
        [ngModel]="controlValue()"
        (ngModelChange)="setControlValue($event)"
        (onBlur)="markControlTouched()"
        [options]="primeOptions()"
        optionLabel="label"
        optionValue="value"
        optionDisabled="disabled"
        [placeholder]="placeholder()"
        [disabled]="controlDisabled()"
        [filter]="filter()"
        [showClear]="showClear()"
        [display]="display()"
        [styleClass]="'fb-multi-select'"
        [class.p-invalid]="controlInvalid()"
      />
      @if (controlInvalid() && controlError()) {
        <small class="fb-field__error">{{ controlError() }}</small>
      }
    </label>
  `,
  styles: [
    ':host{display:block}.fb-field{display:grid;gap:.45rem}.fb-field__label{color:var(--fb-text);font-size:.9rem;font-weight:700;line-height:1.6}.fb-field__error{color:var(--fb-danger);font-size:.8rem;line-height:1.6}:host ::ng-deep .fb-multi-select{width:100%}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbMultiSelectComponent<TValue = unknown> extends FbFormControlBaseComponent<readonly TValue[]> {
  readonly value = model<readonly TValue[]>([]);
  readonly options = input<readonly FbSelectOption<TValue>[]>([]);
  readonly filter = input(true);
  readonly showClear = input(true);
  readonly display = input<'comma' | 'chip'>('chip');
  protected readonly primeOptions = computed(() => [...this.options()]);
}
