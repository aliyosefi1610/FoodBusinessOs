import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { MultiSelectModule } from 'primeng/multiselect';
import { FbDataGridColumn } from '../../primitives';

@Component({
  selector: 'fb-column-selector',
  standalone: true,
  imports: [FormsModule, TranslocoPipe, MultiSelectModule],
  template: `
    <p-multiselect
      [ngModel]="selectedFields()"
      (ngModelChange)="selectedFields.set($event)"
      [options]="columnOptions()"
      optionLabel="label"
      optionValue="value"
      [placeholder]="placeholderKey() | transloco"
      display="chip"
      [styleClass]="'fb-column-selector'"
    />
  `,
  styles: [':host{display:block}:host ::ng-deep .fb-column-selector{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbColumnSelectorComponent<TRow = unknown> {
  readonly columns = input<readonly FbDataGridColumn<TRow>[]>([]);
  readonly selectedFields = model<readonly string[]>([]);
  readonly placeholderKey = input('sharedUi.columnSelector.placeholder');

  protected readonly columnOptions = computed(() =>
    this.columns().map((column) => ({
      label: column.header,
      value: String(column.field),
    })),
  );
}
