import { APP_INITIALIZER, EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { DomainTranslocoLoader } from './loaders/domain-transloco.loader';
import { I18nService } from './services/i18n.service';

export function initializeI18n(i18nService: I18nService): () => void {
  return () => i18nService.initialize();
}

export function provideFbI18n(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideTransloco({
      config: {
        availableLangs: ['en', 'fa'],
        defaultLang: 'en',
        fallbackLang: 'en',
        reRenderOnLangChange: true,
        prodMode: false,
        missingHandler: {
          useFallbackTranslation: true,
        },
      },
      loader: DomainTranslocoLoader,
    }),
    {
      provide: APP_INITIALIZER,
      multi: true,
      deps: [I18nService],
      useFactory: initializeI18n,
    },
  ]);
}

