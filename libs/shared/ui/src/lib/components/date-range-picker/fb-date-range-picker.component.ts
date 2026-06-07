import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { FbFormControlBaseComponent } from '../../primitives';

export type FbDateRange = [Date | null, Date | null];

@Component({
  selector: 'fb-date-range-picker',
  standalone: true,
  imports: [FormsModule, DatePickerModule],
  template: `
    <label class="fb-field">
      @if (label()) {
        <span class="fb-field__label">{{ label() }}</span>
      }
      <p-datepicker
        [ngModel]="controlValue()"
        (ngModelChange)="setControlValue($event)"
        (onBlur)="markControlTouched()"
        selectionMode="range"
        [placeholder]="placeholder()"
        [disabled]="controlDisabled()"
        [readonlyInput]="readonlyInput() || controlReadonly()"
        [showIcon]="showIcon()"
        [dateFormat]="dateFormat()"
        [minDate]="minDate()"
        [maxDate]="maxDate()"
        [styleClass]="'fb-date-range-picker'"
        [class.p-invalid]="controlInvalid()"
      />
      @if (controlInvalid() && controlError()) {
        <small class="fb-field__error">{{ controlError() }}</small>
      }
    </label>
  `,
  styles: [
    ':host{display:block}.fb-field{display:grid;gap:.45rem}.fb-field__label{color:var(--fb-text);font-size:.9rem;font-weight:700;line-height:1.6}.fb-field__error{color:var(--fb-danger);font-size:.8rem;line-height:1.6}:host ::ng-deep .fb-date-range-picker{width:100%}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbDateRangePickerComponent extends FbFormControlBaseComponent<FbDateRange> {
  readonly value = model<FbDateRange>([null, null]);
  readonly readonlyInput = input(false);
  readonly showIcon = input(true);
  readonly dateFormat = input('yy-mm-dd');
  readonly minDate = input<Date>();
  readonly maxDate = input<Date>();
}
