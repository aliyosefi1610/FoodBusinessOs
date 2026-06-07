import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideAppConfig } from '@foodbusinessos/core/api';
import { provideFbI18n } from '../../../../i18n/src';
import { provideFbTheme } from '../../../../theme/src';

export function provideFoodBusinessOSBootstrap(): EnvironmentProviders {
  return makeEnvironmentProviders([provideAppConfig(), provideFbTheme(), provideFbI18n()]);
}
