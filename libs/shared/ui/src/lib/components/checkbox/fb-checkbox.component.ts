import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'fb-checkbox',
  standalone: true,
  imports: [CommonModule, FormsModule, CheckboxModule],
  template: `
    <label class="fb-checkbox">
      <p-checkbox
        [ngModel]="checked()"
        (ngModelChange)="checked.set($event)"
        [binary]="true"
        [disabled]="disabled()"
        [inputId]="inputId()"
      />
      @if (label()) {
        <span>{{ label() }}</span>
      }
    </label>
  `,
  styles: ['.fb-checkbox{display:inline-flex;align-items:center;gap:.5rem}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbCheckboxComponent {
  readonly checked = model(false);
  readonly label = input<string>();
  readonly disabled = input(false);
  readonly inputId = input<string>();
}
