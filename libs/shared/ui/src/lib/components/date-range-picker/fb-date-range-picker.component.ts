import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';

export type FbDateRange = [Date | null, Date | null];

@Component({
  selector: 'fb-date-range-picker',
  standalone: true,
  imports: [FormsModule, DatePickerModule],
  template: `
    <p-datepicker
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      selectionMode="range"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [readonlyInput]="readonlyInput()"
      [showIcon]="showIcon()"
      [dateFormat]="dateFormat()"
      [minDate]="minDate()"
      [maxDate]="maxDate()"
      [styleClass]="'fb-date-range-picker'"
    />
  `,
  styles: [':host{display:block}:host ::ng-deep .fb-date-range-picker{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbDateRangePickerComponent {
  readonly value = model<FbDateRange>([null, null]);
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly readonlyInput = input(false);
  readonly showIcon = input(true);
  readonly dateFormat = input('yy-mm-dd');
  readonly minDate = input<Date>();
  readonly maxDate = input<Date>();
}

