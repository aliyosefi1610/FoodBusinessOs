import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { StepperModule } from 'primeng/stepper';
import { FbStepItem } from '../../primitives';

@Component({
  selector: 'fb-stepper',
  standalone: true,
  imports: [CommonModule, StepperModule],
  template: `
    <p-stepper [value]="activeStep()" (valueChange)="onValueChange($event)">
      <p-step-list>
        @for (step of steps(); track step.id; let index = $index) {
          <p-step [value]="index" [disabled]="step.disabled ?? false">
            {{ step.label }}
          </p-step>
        }
      </p-step-list>
      <p-step-panels>
        @for (step of steps(); track step.id; let index = $index) {
          <p-step-panel [value]="index">
            <ng-content />
          </p-step-panel>
        }
      </p-step-panels>
    </p-stepper>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FbStepperComponent {
  readonly steps = input<readonly FbStepItem[]>([]);
  readonly activeStep = model(0);

  protected onValueChange(value: number | undefined): void {
    if (value !== undefined) {
      this.activeStep.set(value);
    }
  }
}
