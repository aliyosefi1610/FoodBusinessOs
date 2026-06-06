import { computed, inject, Injectable, signal } from '@angular/core';
import { FB_DEFAULT_THEME_MODE, FB_THEME_STORAGE_KEY } from '../theme.tokens';
import { FbResolvedTheme, FbThemeMode, FbThemeState } from '../theme.types';

@Injectable({ providedIn: 'root' })
export class ThemeStore {
  private readonly storageKey = inject(FB_THEME_STORAGE_KEY);
  private readonly defaultMode = inject(FB_DEFAULT_THEME_MODE);
  private readonly modeSignal = signal<FbThemeMode>(this.defaultMode);
  private readonly resolvedThemeSignal = signal<FbResolvedTheme>('light');

  readonly mode = this.modeSignal.asReadonly();
  readonly resolvedTheme = this.resolvedThemeSignal.asReadonly();
  readonly state = computed<FbThemeState>(() => ({
    mode: this.mode(),
    resolvedTheme: this.resolvedTheme(),
  }));

  setMode(mode: FbThemeMode): void {
    this.modeSignal.set(mode);
    this.persist(mode);
  }

  setResolvedTheme(theme: FbResolvedTheme): void {
    this.resolvedThemeSignal.set(theme);
  }

  restore(): FbThemeMode {
    const storedMode = this.readStoredMode();
    this.modeSignal.set(storedMode);
    return storedMode;
  }

  private readStoredMode(): FbThemeMode {
    if (!this.hasBrowserStorage()) {
      return this.defaultMode;
    }

    const value = localStorage.getItem(this.storageKey);
    return value === 'light' || value === 'dark' || value === 'system' ? value : this.defaultMode;
  }

  private persist(mode: FbThemeMode): void {
    if (this.hasBrowserStorage()) {
      localStorage.setItem(this.storageKey, mode);
    }
  }

  private hasBrowserStorage(): boolean {
    return typeof localStorage !== 'undefined';
  }
}

