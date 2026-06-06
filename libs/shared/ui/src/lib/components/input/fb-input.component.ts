import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'fb-input',
  standalone: true,
  imports: [FormsModule, InputTextModule],
  template: `
    <input
      pInputText
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      [type]="type()"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [readonly]="readonly()"
      [attr.autocomplete]="autocomplete()"
      [attr.aria-label]="ariaLabel() || label()"
      class="fb-input"
    />
  `,
  styles: [':host{display:block}.fb-input{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbInputComponent {
  readonly value = model<string>('');
  readonly label = input<string>();
  readonly placeholder = input('');
  readonly type = input<'text' | 'email' | 'tel' | 'url' | 'search'>('text');
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly autocomplete = input<string>();
  readonly ariaLabel = input<string>();
}

