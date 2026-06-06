import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { FbButtonVariant, FbSeverity, FbSize } from '../../primitives';

@Component({
  selector: 'fb-button',
  standalone: true,
  imports: [ButtonModule],
  template: `
    <p-button
      [label]="label()"
      [icon]="icon()"
      [iconPos]="iconPosition()"
      [severity]="primeSeverity()"
      [size]="primeSize()"
      [outlined]="variant() === 'outlined'"
      [text]="variant() === 'text'"
      [disabled]="disabled()"
      [loading]="loading()"
      [styleClass]="styleClass()"
      (onClick)="pressed.emit($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbButtonComponent {
  readonly label = input.required<string>();
  readonly icon = input<string>();
  readonly iconPosition = input<'left' | 'right'>('left');
  readonly severity = input<FbSeverity>('primary');
  readonly size = input<FbSize>('medium');
  readonly variant = input<FbButtonVariant>('solid');
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly styleClass = input<string>();
  readonly pressed = output<Event>();

  protected readonly primeSize = computed<'small' | 'large' | undefined>(() => {
    const size = this.size();
    return size === 'medium' ? undefined : size;
  });
  protected readonly primeSeverity = computed(() => mapPrimeSeverity(this.severity()));
}

function mapPrimeSeverity(severity: FbSeverity): 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'help' | 'contrast' | undefined {
  if (severity === 'primary') {
    return undefined;
  }

  if (severity === 'warning') {
    return 'warn';
  }

  return severity;
}
