import { computed, inject, Injectable, signal } from '@angular/core';
import { FB_DEFAULT_LANGUAGE, FB_LANGUAGE_STORAGE_KEY, FB_SUPPORTED_LANGUAGES } from '../i18n.tokens';
import { FbDirection, FbI18nState, FbLanguageCode } from '../i18n.types';

@Injectable({ providedIn: 'root' })
export class I18nStore {
  private readonly storageKey = inject(FB_LANGUAGE_STORAGE_KEY);
  private readonly defaultLanguage = inject(FB_DEFAULT_LANGUAGE);
  private readonly supportedLanguages = inject(FB_SUPPORTED_LANGUAGES);
  private readonly languageSignal = signal<FbLanguageCode>(this.defaultLanguage);

  readonly language = this.languageSignal.asReadonly();
  readonly direction = computed<FbDirection>(() => this.resolveDirection(this.language()));
  readonly state = computed<FbI18nState>(() => ({
    language: this.language(),
    direction: this.direction(),
  }));

  setLanguage(language: FbLanguageCode): void {
    this.languageSignal.set(language);
    this.persist(language);
  }

  restore(): FbLanguageCode {
    this.languageSignal.set(this.defaultLanguage);
    this.persist(this.defaultLanguage);
    return this.defaultLanguage;
  }

  private resolveDirection(language: FbLanguageCode): FbDirection {
    return this.supportedLanguages.find((item) => item.code === language)?.direction ?? 'ltr';
  }

  private readStoredLanguage(): FbLanguageCode {
    if (!this.hasBrowserStorage()) {
      return this.defaultLanguage;
    }

    const value = localStorage.getItem(this.storageKey);
    return value === 'en' || value === 'fa' ? value : this.defaultLanguage;
  }

  private persist(language: FbLanguageCode): void {
    if (this.hasBrowserStorage()) {
      localStorage.setItem(this.storageKey, language);
    }
  }

  private hasBrowserStorage(): boolean {
    return typeof localStorage !== 'undefined';
  }
}
