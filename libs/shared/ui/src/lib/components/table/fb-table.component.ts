import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TableModule } from 'primeng/table';
import { FbTableColumn } from '../../primitives';

@Component({
  selector: 'fb-table',
  standalone: true,
  imports: [CommonModule, TableModule],
  template: `
    <p-table
      [value]="primeRows()"
      [paginator]="paginator()"
      [rows]="pageSize()"
      [loading]="loading()"
      [dataKey]="dataKey()"
      [rowHover]="true"
      [styleClass]="'fb-table-shell'"
      [tableStyleClass]="'fb-table'"
      (onRowSelect)="onRowSelect($event.data)"
    >
      <ng-template pTemplate="header">
        <tr>
          @for (column of columns(); track column.field) {
            <th [style.width]="column.width">
              {{ column.header }}
            </th>
          }
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-row>
        <tr>
          @for (column of columns(); track column.field) {
          <td [class]="'fb-table__cell fb-table__cell--' + (column.align || 'start')">
            @if (column.template) {
              <ng-container
                *ngTemplateOutlet="column.template; context: { $implicit: row, row: row, value: row[column.field] }"
              />
            } @else {
              {{ row[column.field] }}
            }
          </td>
          }
        </tr>
      </ng-template>
    </p-table>
  `,
  styles: [':host{display:block}.fb-table__cell--center{text-align:center}.fb-table__cell--end{text-align:end}.fb-table__cell--start{text-align:start}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbTableComponent<TRow extends Record<string, unknown> = Record<string, unknown>> {
  readonly rows = input<readonly TRow[]>([]);
  readonly columns = input<readonly FbTableColumn<TRow>[]>([]);
  readonly loading = input(false);
  readonly paginator = input(false);
  readonly pageSize = input(25);
  readonly dataKey = input<string>();
  readonly rowSelected = output<TRow>();
  protected readonly primeRows = computed(() => [...this.rows()]);

  protected onRowSelect(row: unknown): void {
    this.rowSelected.emit(row as TRow);
  }
}
