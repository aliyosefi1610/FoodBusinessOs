import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { FbSelectOption } from '../../primitives';

@Component({
  selector: 'fb-select',
  standalone: true,
  imports: [FormsModule, SelectModule],
  template: `
    <p-select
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
      [styleClass]="'fb-select'"
    />
  `,
  styles: [':host{display:block}:host ::ng-deep .fb-select{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbSelectComponent<TValue = unknown> {
  readonly value = model<TValue | null>(null);
  readonly options = input<readonly FbSelectOption<TValue>[]>([]);
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly filter = input(false);
  readonly showClear = input(true);
  protected readonly primeOptions = computed(() => [...this.options()]);
}
