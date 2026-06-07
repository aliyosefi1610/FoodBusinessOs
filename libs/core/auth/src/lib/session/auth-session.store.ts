import { Injectable, computed, signal } from '@angular/core';
import { CurrentUserStore } from '@foodbusinessos/core/current-user';
import { TenantContextStore } from '@foodbusinessos/core/tenant-context';
import { AuthSession } from './auth-session.types';
import { AuthStorageService } from './auth-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthSessionStore {
  private readonly sessionSignal = signal<AuthSession | null>(null);

  readonly session = this.sessionSignal.asReadonly();
  readonly isAuthenticated = computed(() => Boolean(this.sessionSignal()?.accessToken));
  readonly accessToken = computed(() => this.sessionSignal()?.accessToken ?? null);
  readonly refreshToken = computed(() => this.sessionSignal()?.refreshToken ?? null);
  readonly tenantId = computed(() => this.sessionSignal()?.tenantId ?? null);

  constructor(
    private readonly storage: AuthStorageService,
    private readonly currentUser: CurrentUserStore,
    private readonly tenantContext: TenantContextStore,
  ) {
    const restored = this.storage.read();

    if (restored) {
      this.setSession(restored);
    }
  }

  setSession(session: AuthSession): void {
    this.sessionSignal.set(session);
    this.storage.write(session);
    this.currentUser.setUser({
      id: session.userId,
      name: session.displayName || session.email,
      role: 'User',
      initials: initialsFrom(session.displayName || session.email),
    });
    this.tenantContext.setTenant({
      ...this.tenantContext.tenant(),
      id: session.tenantId,
    });
  }

  clear(): void {
    this.sessionSignal.set(null);
    this.storage.clear();
  }
}

function initialsFrom(value: string): string {
  const parts = value
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) {
    return 'FB';
  }

  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}
