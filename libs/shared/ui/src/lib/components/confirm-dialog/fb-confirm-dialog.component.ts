import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { FbButtonComponent } from '../button';
import { FbDialogComponent } from '../dialog';

@Component({
  selector: 'fb-confirm-dialog',
  standalone: true,
  imports: [TranslocoPipe, FbDialogComponent, FbButtonComponent],
  template: `
    <fb-dialog [(visible)]="visible" [title]="titleKey() | transloco" [width]="width()" (closed)="cancelled.emit()">
      <p class="fb-confirm-dialog__message">{{ messageKey() | transloco }}</p>
      <div fbDialogFooter class="fb-confirm-dialog__footer">
        <fb-button [label]="cancelLabelKey() | transloco" variant="text" severity="secondary" (pressed)="onCancel()" />
        <fb-button [label]="confirmLabelKey() | transloco" [severity]="severity()" (pressed)="onConfirm()" />
      </div>
    </fb-dialog>
  `,
  styles: [
    '.fb-confirm-dialog__message{margin:0;line-height:1.6}.fb-confirm-dialog__footer{display:flex;justify-content:flex-end;gap:.5rem}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbConfirmDialogComponent {
  readonly visible = model(false);
  readonly titleKey = input('sharedUi.confirmDialog.title');
  readonly messageKey = input.required<string>();
  readonly width = input('30rem');
  readonly confirmLabelKey = input('sharedUi.actions.confirm');
  readonly cancelLabelKey = input('sharedUi.actions.cancel');
  readonly severity = input<'primary' | 'danger' | 'warning'>('primary');
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();

  protected onConfirm(): void {
    this.confirmed.emit();
    this.visible.set(false);
  }

  protected onCancel(): void {
    this.cancelled.emit();
    this.visible.set(false);
  }
}
