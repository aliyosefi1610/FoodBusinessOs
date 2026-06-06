import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideFbI18n } from '../../../../i18n/src';
import { provideFbTheme } from '../../../../theme/src';

export function provideFoodBusinessOSBootstrap(): EnvironmentProviders {
  return makeEnvironmentProviders([provideFbTheme(), provideFbI18n()]);
}

