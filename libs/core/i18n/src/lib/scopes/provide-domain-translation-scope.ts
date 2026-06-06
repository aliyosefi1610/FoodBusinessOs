import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideTranslocoScope } from '@jsverse/transloco';

export function provideDomainTranslationScope(scope: string, alias?: string): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideTranslocoScope({
      scope,
      alias,
    }),
  ]);
}

