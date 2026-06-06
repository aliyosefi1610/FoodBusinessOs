import { APP_INITIALIZER, EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ThemeService } from './services/theme.service';

export function initializeTheme(themeService: ThemeService): () => void {
  return () => themeService.initialize();
}

export function provideFbTheme(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: APP_INITIALIZER,
      multi: true,
      deps: [ThemeService],
      useFactory: initializeTheme,
    },
  ]);
}

