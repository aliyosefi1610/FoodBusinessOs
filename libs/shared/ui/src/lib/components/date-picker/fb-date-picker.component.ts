import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';

@Component({
  selector: 'fb-date-picker',
  standalone: true,
  imports: [FormsModule, DatePickerModule],
  template: `
    <p-datepicker
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [readonlyInput]="readonlyInput()"
      [showIcon]="showIcon()"
      [dateFormat]="dateFormat()"
      [minDate]="minDate()"
      [maxDate]="maxDate()"
      [styleClass]="'fb-date-picker'"
    />
  `,
  styles: [':host{display:block}:host ::ng-deep .fb-date-picker{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbDatePickerComponent {
  readonly value = model<Date | null>(null);
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly readonlyInput = input(false);
  readonly showIcon = input(true);
  readonly dateFormat = input('yy-mm-dd');
  readonly minDate = input<Date>();
  readonly maxDate = input<Date>();
}

