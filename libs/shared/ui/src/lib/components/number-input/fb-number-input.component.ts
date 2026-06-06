import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';

@Component({
  selector: 'fb-number-input',
  standalone: true,
  imports: [FormsModule, InputNumberModule],
  template: `
    <p-inputNumber
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [readonly]="readonly()"
      [min]="min()"
      [max]="max()"
      [minFractionDigits]="minFractionDigits()"
      [maxFractionDigits]="maxFractionDigits()"
      [mode]="mode()"
      [currency]="currency()"
      [locale]="locale()"
      [showButtons]="showButtons()"
      [styleClass]="'fb-number-input'"
    />
  `,
  styles: [':host{display:block}:host ::ng-deep .fb-number-input{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbNumberInputComponent {
  readonly value = model<number | null>(null);
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly min = input<number>();
  readonly max = input<number>();
  readonly minFractionDigits = input<number>();
  readonly maxFractionDigits = input<number>();
  readonly mode = input<'decimal' | 'currency'>('decimal');
  readonly currency = input<string>();
  readonly locale = input<string>();
  readonly showButtons = input(false);
}

