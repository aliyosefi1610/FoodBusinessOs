import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';

@Component({
  selector: 'fb-radio',
  standalone: true,
  imports: [CommonModule, FormsModule, RadioButtonModule],
  template: `
    <label class="fb-radio">
      <p-radiobutton
        [ngModel]="value()"
        (ngModelChange)="value.set($event)"
        [value]="optionValue()"
        [name]="name()"
        [disabled]="disabled()"
        [inputId]="inputId()"
      />
      @if (label()) {
        <span>{{ label() }}</span>
      }
    </label>
  `,
  styles: ['.fb-radio{display:inline-flex;align-items:center;gap:.5rem}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbRadioComponent<TValue = unknown> {
  readonly value = model<TValue | null>(null);
  readonly optionValue = input.required<TValue>();
  readonly name = input.required<string>();
  readonly label = input<string>();
  readonly disabled = input(false);
  readonly inputId = input<string>();
}
