import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { FbSeverity } from '../../primitives';

@Component({
  selector: 'fb-badge',
  standalone: true,
  imports: [BadgeModule],
  template: `<p-badge [value]="value()" [severity]="primeSeverity()" [size]="size()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbBadgeComponent {
  readonly value = input.required<string | number>();
  readonly severity = input<FbSeverity>('info');
  readonly size = input<'small' | 'large' | 'xlarge'>('small');
  protected readonly primeSeverity = computed(() => mapPrimeSeverity(this.severity()));
}

function mapPrimeSeverity(severity: FbSeverity): 'info' | 'success' | 'warn' | 'danger' | 'secondary' | 'contrast' | undefined {
  if (severity === 'primary' || severity === 'help') {
    return undefined;
  }

  return severity === 'warning' ? 'warn' : severity;
}
