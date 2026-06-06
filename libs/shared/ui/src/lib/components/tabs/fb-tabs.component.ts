import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { FbTabItem } from '../../primitives';

@Component({
  selector: 'fb-tabs',
  standalone: true,
  imports: [CommonModule, TabsModule],
  template: `
    <p-tabs [value]="activeTab()" (valueChange)="onValueChange($event)">
      <p-tablist>
        @for (tab of tabs(); track tab.id) {
          <p-tab [value]="tab.id" [disabled]="tab.disabled">
            @if (tab.icon) {
              <i [class]="tab.icon"></i>
            }
            <span>{{ tab.label }}</span>
          </p-tab>
        }
      </p-tablist>
      <p-tabpanels>
        @for (tab of tabs(); track tab.id) {
          <p-tabpanel [value]="tab.id">
            <ng-content />
          </p-tabpanel>
        }
      </p-tabpanels>
    </p-tabs>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbTabsComponent {
  readonly tabs = input<readonly FbTabItem[]>([]);
  readonly activeTab = model<string>('');

  protected onValueChange(value: string | number | undefined): void {
    if (value !== undefined) {
      this.activeTab.set(String(value));
    }
  }
}
