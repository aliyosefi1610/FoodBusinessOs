import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'fb-dialog',
  standalone: true,
  imports: [DialogModule],
  template: `
    <p-dialog
      [visible]="visible()"
      (visibleChange)="visible.set($event)"
      [modal]="modal()"
      [header]="title()"
      [closable]="closable()"
      [draggable]="false"
      [resizable]="false"
      [style]="{ width: width() }"
      [styleClass]="'fb-dialog'"
      (onHide)="closed.emit()"
    >
      <ng-content />
      <ng-template pTemplate="footer">
        <ng-content select="[fbDialogFooter]" />
      </ng-template>
    </p-dialog>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbDialogComponent {
  readonly visible = model(false);
  readonly title = input('');
  readonly width = input('36rem');
  readonly modal = input(true);
  readonly closable = input(true);
  readonly closed = output<void>();
}
