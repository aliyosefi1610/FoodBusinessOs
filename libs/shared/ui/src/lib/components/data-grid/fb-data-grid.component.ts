import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { TableModule } from 'primeng/table';
import { FbDataGridColumn, FbSortDirection } from '../../primitives';

export interface FbDataGridLazyLoadEvent {
  first: number;
  rows: number;
  sortField?: string;
  sortOrder?: FbSortDirection;
}

@Component({
  selector: 'fb-data-grid',
  standalone: true,
  imports: [CommonModule, TranslocoPipe, TableModule],
  template: `
    <p-table
      [value]="primeRows()"
      [columns]="visibleColumns()"
      [loading]="loading()"
      [paginator]="paginator()"
      [rows]="pageSize()"
      [totalRecords]="totalRecords()"
      [lazy]="lazy()"
      [dataKey]="dataKey()"
      [scrollable]="scrollable()"
      [rowHover]="true"
      [styleClass]="'fb-table-shell'"
      [tableStyleClass]="'fb-data-grid'"
      (onLazyLoad)="lazyLoad.emit($event)"
      (onRowSelect)="onRowSelect($event.data)"
    >
      <ng-template pTemplate="header" let-columns>
        <tr>
          @for (column of columns; track column.field) {
          <th [pSortableColumn]="column.sortable ? column.field : undefined">
            {{ column.header }}
            @if (column.sortable) {
              <p-sortIcon [field]="column.field" />
            }
          </th>
          }
        </tr>
      </ng-template>
      <ng-template pTemplate="body" let-row let-columns="columns">
        <tr>
          @for (column of columns; track column.field) {
          <td>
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
      <ng-template pTemplate="emptymessage">
        <tr>
          <td [attr.colspan]="visibleColumns().length || 1">{{ emptyMessageKey() | transloco }}</td>
        </tr>
      </ng-template>
    </p-table>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbDataGridComponent<TRow extends Record<string, unknown> = Record<string, unknown>> {
  readonly rows = input<readonly TRow[]>([]);
  readonly columns = input<readonly FbDataGridColumn<TRow>[]>([]);
  readonly loading = input(false);
  readonly paginator = input(true);
  readonly pageSize = input(25);
  readonly totalRecords = input(0);
  readonly lazy = input(false);
  readonly dataKey = input<string>();
  readonly scrollable = input(true);
  readonly emptyMessageKey = input('sharedUi.states.noRecords');
  readonly selectedRows = model<readonly TRow[]>([]);
  readonly lazyLoad = output<unknown>();
  readonly rowSelected = output<TRow>();

  protected readonly visibleColumns = computed(() => this.columns().filter((column) => column.visible !== false));
  protected readonly primeRows = computed(() => [...this.rows()]);

  protected onRowSelect(row: unknown): void {
    this.rowSelected.emit(row as TRow);
  }
}
