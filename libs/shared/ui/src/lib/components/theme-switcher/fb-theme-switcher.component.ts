import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FbThemeMode } from '../../primitives';

export interface FbThemeSwitcherOption {
  labelKey: string;
  icon: string;
  value: FbThemeMode;
}

@Component({
  selector: 'fb-theme-switcher',
  standalone: true,
  imports: [FormsModule, TranslocoPipe, SelectButtonModule],
  template: `
    <p-selectButton
      [ngModel]="theme()"
      (ngModelChange)="theme.set($event); themeChanged.emit($event)"
      [options]="primeOptions()"
      optionValue="value"
      [disabled]="disabled()"
      [styleClass]="'fb-theme-switcher'"
    >
      <ng-template pTemplate="item" let-themeOption>
        <span class="fb-theme-switcher__item" [attr.title]="themeOption.labelKey | transloco">
          <i [class]="themeOption.icon" aria-hidden="true"></i>
          <span class="fb-theme-switcher__label">{{ themeOption.labelKey | transloco }}</span>
        </span>
      </ng-template>
    </p-selectButton>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      :host ::ng-deep .fb-theme-switcher {
        display: inline-flex;
      }

      :host ::ng-deep .fb-theme-switcher .p-togglebutton {
        min-width: var(--fb-app-control-height, 2.75rem);
        width: var(--fb-app-control-height, 2.75rem);
        height: var(--fb-app-control-height, 2.75rem);
        padding-inline: 0;
      }

      .fb-theme-switcher__item {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .fb-theme-switcher__label {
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
export class FbThemeSwitcherComponent {
  readonly theme = model<FbThemeMode>('system');
  readonly disabled = input(false);
  readonly options = input<readonly FbThemeSwitcherOption[]>([
    { labelKey: 'sharedUi.theme.light', icon: 'pi pi-sun', value: 'light' },
    { labelKey: 'sharedUi.theme.dark', icon: 'pi pi-moon', value: 'dark' },
    { labelKey: 'sharedUi.theme.system', icon: 'pi pi-desktop', value: 'system' },
  ]);
  readonly themeChanged = output<FbThemeMode>();
  protected readonly primeOptions = computed(() => [...this.options()]);
}
