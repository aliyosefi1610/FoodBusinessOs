export type FbLanguageCode = 'en' | 'fa';
export type FbDirection = 'ltr' | 'rtl';

export interface FbLanguage {
  code: FbLanguageCode;
  labelKey: string;
  direction: FbDirection;
}

export interface FbI18nState {
  language: FbLanguageCode;
  direction: FbDirection;
}

export interface FbTranslationScope {
  scope: string;
  alias?: string;
}

