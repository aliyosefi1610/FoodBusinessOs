import { InjectionToken } from '@angular/core';
import { FbThemeMode } from './theme.types';

export const FB_THEME_STORAGE_KEY = new InjectionToken<string>('FB_THEME_STORAGE_KEY', {
  providedIn: 'root',
  factory: () => 'foodbusinessos.theme.mode',
});

export const FB_DEFAULT_THEME_MODE = new InjectionToken<FbThemeMode>('FB_DEFAULT_THEME_MODE', {
  providedIn: 'root',
  factory: () => 'system',
});

