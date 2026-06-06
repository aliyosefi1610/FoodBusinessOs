import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { SelectModule } from 'primeng/select';
import { FbLanguageOption } from '../../primitives';

@Component({
  selector: 'fb-language-switcher',
  standalone: true,
  imports: [FormsModule, TranslocoPipe, SelectModule],
  template: `
    <p-select
      [ngModel]="language()"
      (ngModelChange)="language.set($event); languageChanged.emit($event)"
      [options]="primeLanguages()"
      optionValue="code"
      [disabled]="disabled()"
      [styleClass]="'fb-language-switcher'"
    >
      <ng-template pTemplate="selectedItem" let-languageOption>
        <span class="fb-language-switcher__selected" [attr.title]="languageOption.labelKey | transloco">
          <i class="pi pi-language" aria-hidden="true"></i>
          <span class="fb-language-switcher__label">{{ languageOption.labelKey | transloco }}</span>
        </span>
      </ng-template>
      <ng-template pTemplate="item" let-languageOption>
        <span class="fb-language-switcher__option">
          <i class="pi pi-language" aria-hidden="true"></i>
          <span>{{ languageOption.labelKey | transloco }}</span>
        </span>
      </ng-template>
    </p-select>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      :host ::ng-deep .fb-language-switcher {
        min-width: var(--fb-app-control-height, 2.75rem);
        width: var(--fb-app-control-height, 2.75rem);
        height: var(--fb-app-control-height, 2.75rem);
      }

      :host ::ng-deep .fb-language-switcher .p-select-label {
        display: grid;
        place-items: center;
        padding-inline: 0;
      }

      .fb-language-switcher__selected,
      .fb-language-switcher__option {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }

      .fb-language-switcher__selected {
        justify-content: center;
      }

      .fb-language-switcher__label {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbLanguageSwitcherComponent {
  readonly language = model('en');
  readonly languages = input<readonly FbLanguageOption[]>([
    { code: 'fa', labelKey: 'sharedUi.language.persian', direction: 'rtl' },
    { code: 'en', labelKey: 'sharedUi.language.english', direction: 'ltr' },
  ]);
  readonly disabled = input(false);
  readonly languageChanged = output<string>();
  protected readonly primeLanguages = computed(() => [...this.languages()]);
}
