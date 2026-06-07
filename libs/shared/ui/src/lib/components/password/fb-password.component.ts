import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'primeng/password';
import { FbFormControlBaseComponent } from '../../primitives';

@Component({
  selector: 'fb-password',
  standalone: true,
  imports: [FormsModule, PasswordModule],
  template: `
    <label class="fb-field">
      @if (label()) {
        <span class="fb-field__label">{{ label() }}</span>
      }
      <p-password
        [ngModel]="controlValue()"
        (ngModelChange)="setControlValue($event)"
        (onBlur)="markControlTouched()"
        [placeholder]="placeholder()"
        [disabled]="controlDisabled()"
        [toggleMask]="toggleMask()"
        [feedback]="feedback()"
        [inputStyleClass]="passwordInputStyleClass()"
        [styleClass]="'fb-password'"
        [autocomplete]="autocomplete()"
        [ariaLabel]="ariaLabel() || label()"
      />
      @if (controlInvalid() && controlError()) {
        <small class="fb-field__error">{{ controlError() }}</small>
      }
    </label>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .fb-field {
        display: grid;
        gap: 0.45rem;
      }
      .fb-field__label {
        color: var(--fb-text);
        font-size: 0.9rem;
        font-weight: 700;
        line-height: 1.6;
      }
      .fb-password {
        width: 100%;
      }
      :host ::ng-deep .fb-password__input {
        width: 100%;
      }
      .fb-field__error {
        color: var(--fb-danger);
        font-size: 0.8rem;
        line-height: 1.6;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbPasswordComponent extends FbFormControlBaseComponent<string> {
  readonly value = model<string>('');
  readonly autocomplete = input<string>();
  readonly toggleMask = input(true);
  readonly feedback = input(false);

  passwordInputStyleClass(): string {
    return this.controlInvalid() ? 'fb-password__input p-invalid' : 'fb-password__input';
  }
}
