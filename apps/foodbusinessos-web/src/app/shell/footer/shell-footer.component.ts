import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'fb-shell-footer',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <footer class="shell-footer">
      <span>{{ 'core.appName' | transloco }}</span>
      <span>{{ 'shell.footer.secureWorkspace' | transloco }}</span>
    </footer>
  `,
  styleUrl: './shell-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShellFooterComponent {}
