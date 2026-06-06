import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TagModule } from 'primeng/tag';
import { FbSeverity } from '../../primitives';

@Component({
  selector: 'fb-tag',
  standalone: true,
  imports: [TagModule],
  template: `<p-tag [value]="value()" [severity]="primeSeverity()" [icon]="icon()" [rounded]="rounded()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbTagComponent {
  readonly value = input.required<string>();
  readonly severity = input<FbSeverity>('info');
  readonly icon = input<string>();
  readonly rounded = input(true);
  protected readonly primeSeverity = computed(() => mapPrimeSeverity(this.severity()));
}

function mapPrimeSeverity(severity: FbSeverity): 'info' | 'success' | 'warn' | 'danger' | 'secondary' | 'contrast' | undefined {
  if (severity === 'primary' || severity === 'help') {
    return undefined;
  }

  return severity === 'warning' ? 'warn' : severity;
}
