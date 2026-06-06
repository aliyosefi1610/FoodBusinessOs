import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';

@Component({
  selector: 'fb-password',
  standalone: true,
  imports: [FormsModule, PasswordModule],
  template: `
    <p-password
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [toggleMask]="toggleMask()"
      [feedback]="feedback()"
      [inputStyleClass]="'fb-password__input'"
      [styleClass]="'fb-password'"
      [attr.aria-label]="ariaLabel() || label()"
    />
  `,
  styles: [':host{display:block}.fb-password{width:100%}:host ::ng-deep .fb-password__input{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbPasswordComponent {
  readonly value = model<string>('');
  readonly label = input<string>();
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly toggleMask = input(true);
  readonly feedback = input(false);
  readonly ariaLabel = input<string>();
}
