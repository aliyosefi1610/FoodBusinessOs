import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

@Component({
  selector: 'fb-switch',
  standalone: true,
  imports: [CommonModule, FormsModule, ToggleSwitchModule],
  template: `
    <label class="fb-switch">
      <p-toggleswitch
        [ngModel]="checked()"
        (ngModelChange)="checked.set($event)"
        [disabled]="disabled()"
        [inputId]="inputId()"
      />
      @if (label()) {
        <span>{{ label() }}</span>
      }
    </label>
  `,
  styles: ['.fb-switch{display:inline-flex;align-items:center;gap:.5rem}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbSwitchComponent {
  readonly checked = model(false);
  readonly label = input<string>();
  readonly disabled = input(false);
  readonly inputId = input<string>();
}
