import { Injectable } from '@angular/core';
import { AuthSession } from './auth-session.types';

const STORAGE_KEY = 'foodbusinessos.auth.session';

@Injectable({ providedIn: 'root' })
export class AuthStorageService {
  read(): AuthSession | null {
    const value = localStorage.getItem(STORAGE_KEY);

    if (!value) {
      return null;
    }

    try {
      return JSON.parse(value) as AuthSession;
    } catch {
      this.clear();
      return null;
    }
  }

  write(session: AuthSession): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}
