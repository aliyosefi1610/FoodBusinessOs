import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';
import { FbSelectOption } from '../../primitives';

@Component({
  selector: 'fb-multi-select',
  standalone: true,
  imports: [FormsModule, MultiSelectModule],
  template: `
    <p-multiselect
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      [options]="primeOptions()"
      optionLabel="label"
      optionValue="value"
      optionDisabled="disabled"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [filter]="filter()"
      [showClear]="showClear()"
      [display]="display()"
      [styleClass]="'fb-multi-select'"
    />
  `,
  styles: [':host{display:block}:host ::ng-deep .fb-multi-select{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbMultiSelectComponent<TValue = unknown> {
  readonly value = model<readonly TValue[]>([]);
  readonly options = input<readonly FbSelectOption<TValue>[]>([]);
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly filter = input(true);
  readonly showClear = input(true);
  readonly display = input<'comma' | 'chip'>('chip');
  protected readonly primeOptions = computed(() => [...this.options()]);
}
