import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';

@Component({
  selector: 'fb-drawer',
  standalone: true,
  imports: [DrawerModule],
  template: `
    <p-drawer
      [visible]="visible()"
      (visibleChange)="visible.set($event)"
      [header]="title()"
      [position]="position()"
      [modal]="modal()"
      [styleClass]="'fb-drawer'"
      (onHide)="closed.emit()"
    >
      <ng-content />
    </p-drawer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbDrawerComponent {
  readonly visible = model(false);
  readonly title = input('');
  readonly position = input<'left' | 'right' | 'top' | 'bottom'>('right');
  readonly modal = input(true);
  readonly closed = output<void>();
}

