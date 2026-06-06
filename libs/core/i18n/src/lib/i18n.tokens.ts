import { InjectionToken } from '@angular/core';
import { FbLanguage, FbLanguageCode } from './i18n.types';

export const FB_LANGUAGE_STORAGE_KEY = new InjectionToken<string>('FB_LANGUAGE_STORAGE_KEY', {
  providedIn: 'root',
  factory: () => 'foodbusinessos.i18n.language',
});

export const FB_DEFAULT_LANGUAGE = new InjectionToken<FbLanguageCode>('FB_DEFAULT_LANGUAGE', {
  providedIn: 'root',
  factory: () => 'en',
});

export const FB_SUPPORTED_LANGUAGES = new InjectionToken<readonly FbLanguage[]>('FB_SUPPORTED_LANGUAGES', {
  providedIn: 'root',
  factory: () => [
    { code: 'en', labelKey: 'sharedUi.language.english', direction: 'ltr' },
    { code: 'fa', labelKey: 'sharedUi.language.persian', direction: 'rtl' },
  ],
});

