import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { InputTextModule } from 'primeng/inputtext';
import { FbIconButtonComponent } from '../icon-button';

@Component({
  selector: 'fb-search-box',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslocoPipe, InputTextModule, FbIconButtonComponent],
  template: `
    <div class="fb-search-box">
      <i class="pi pi-search" aria-hidden="true"></i>
      <input
        pInputText
        [ngModel]="query()"
        (ngModelChange)="query.set($event); queryChanged.emit($event)"
        [placeholder]="placeholderKey() | transloco"
        [disabled]="disabled()"
        type="search"
      />
      @if (query()) {
        <fb-icon-button
          icon="pi pi-times"
          [ariaLabel]="'sharedUi.actions.clearSearch' | transloco"
          (pressed)="clear()"
        />
      }
    </div>
  `,
  styles: [
    '.fb-search-box{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.5rem;width:100%}.fb-search-box input{width:100%}',
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbSearchBoxComponent {
  readonly query = model('');
  readonly placeholderKey = input('sharedUi.search.placeholder');
  readonly disabled = input(false);
  readonly queryChanged = output<string>();

  protected clear(): void {
    this.query.set('');
    this.queryChanged.emit('');
  }
}
