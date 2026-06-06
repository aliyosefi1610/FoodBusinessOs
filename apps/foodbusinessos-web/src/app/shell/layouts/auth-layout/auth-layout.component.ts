import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'fb-auth-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main class="auth-layout">
      <router-outlet />
    </main>
  `,
  styles: [
    `
      .auth-layout {
        min-height: 100dvh;
        display: grid;
        place-items: center;
        background: var(--fb-background);
        color: var(--fb-text);
        padding: 1rem;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLayoutComponent {}

