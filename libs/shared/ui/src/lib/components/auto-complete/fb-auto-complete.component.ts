import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';
import { FbFormControlBaseComponent } from '../../primitives';

@Component({
  selector: 'fb-auto-complete',
  standalone: true,
  imports: [FormsModule, AutoCompleteModule],
  template: `
    <label class="fb-field">
      @if (label()) {
        <span class="fb-field__label">{{ label() }}</span>
      }
      <p-autocomplete
        [ngModel]="controlValue()"
        (ngModelChange)="setControlValue($event)"
        (onBlur)="markControlTouched()"
        [suggestions]="primeSuggestions()"
        [optionLabel]="optionLabel()"
        [placeholder]="placeholder()"
        [disabled]="controlDisabled()"
        [dropdown]="dropdown()"
        [forceSelection]="forceSelection()"
        [styleClass]="'fb-auto-complete'"
        (completeMethod)="search.emit($event)"
        [class.p-invalid]="controlInvalid()"
      />
      @if (controlInvalid() && controlError()) {
        <small class="fb-field__error">{{ controlError() }}</small>
      }
    </label>
  `,
  styles: [
    ':host{display:block}.fb-field{display:grid;gap:.45rem}.fb-field__label{color:var(--fb-text);font-size:.9rem;font-weight:700;line-height:1.6}.fb-field__error{color:var(--fb-danger);font-size:.8rem;line-height:1.6}:host ::ng-deep .fb-auto-complete{width:100%}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbAutoCompleteComponent<TValue = unknown> extends FbFormControlBaseComponent<TValue | string | null> {
  readonly value = model<TValue | string | null>(null);
  readonly suggestions = input<readonly TValue[]>([]);
  readonly optionLabel = input<string>();
  readonly dropdown = input(false);
  readonly forceSelection = input(false);
  readonly search = output<AutoCompleteCompleteEvent>();
  protected readonly primeSuggestions = computed(() => [...this.suggestions()]);
}
