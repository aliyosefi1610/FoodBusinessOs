import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'primeng/autocomplete';

@Component({
  selector: 'fb-auto-complete',
  standalone: true,
  imports: [FormsModule, AutoCompleteModule],
  template: `
    <p-autocomplete
      [ngModel]="value()"
      (ngModelChange)="value.set($event)"
      [suggestions]="primeSuggestions()"
      [optionLabel]="optionLabel()"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [dropdown]="dropdown()"
      [forceSelection]="forceSelection()"
      [styleClass]="'fb-auto-complete'"
      (completeMethod)="search.emit($event)"
    />
  `,
  styles: [':host{display:block}:host ::ng-deep .fb-auto-complete{width:100%}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbAutoCompleteComponent<TValue = unknown> {
  readonly value = model<TValue | string | null>(null);
  readonly suggestions = input<readonly TValue[]>([]);
  readonly optionLabel = input<string>();
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly dropdown = input(false);
  readonly forceSelection = input(false);
  readonly search = output<AutoCompleteCompleteEvent>();
  protected readonly primeSuggestions = computed(() => [...this.suggestions()]);
}
