import { Injectable, inject } from '@angular/core';
import { AppConfigService } from '@foodbusinessos/core/api';
import { Observable, tap } from 'rxjs';
import { AuthApiService } from '../api';
import { AuthLoginFormValue, AuthSession } from './auth-session.types';
import { AuthSessionStore } from './auth-session.store';

@Injectable({ providedIn: 'root' })
export class AuthFacade {
  private readonly api = inject(AuthApiService);
  private readonly config = inject(AppConfigService);
  private readonly sessionStore = inject(AuthSessionStore);

  readonly session = this.sessionStore.session;
  readonly isAuthenticated = this.sessionStore.isAuthenticated;

  login(value: AuthLoginFormValue): Observable<AuthSession> {
    return this.api
      .login({
        tenantId: value.tenantId.trim(),
        email: value.email.trim(),
        password: value.password,
        deviceName: value.deviceName.trim() || this.config.auth.defaultDeviceName,
      })
      .pipe(tap((session) => this.sessionStore.setSession(session)));
  }

  logout(): Observable<void> | null {
    const session = this.session();

    if (!session) {
      return null;
    }

    return this.api
      .logout({
        tenantId: session.tenantId,
        refreshToken: session.refreshToken,
      })
      .pipe(tap(() => this.sessionStore.clear()));
  }

  clear(): void {
    this.sessionStore.clear();
  }
}
