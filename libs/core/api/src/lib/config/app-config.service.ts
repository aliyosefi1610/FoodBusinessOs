import { Injectable } from '@angular/core';
import { FbAppConfig } from './app-config.types';

const CONFIG_URL = 'assets/config/app-config.json';

@Injectable({ providedIn: 'root' })
export class AppConfigService {
  private configValue: FbAppConfig | null = null;

  get config(): FbAppConfig {
    if (!this.configValue) {
      throw new Error('Application config has not been loaded yet.');
    }

    return this.configValue;
  }

  get api() {
    return this.config.api;
  }

  get auth() {
    return this.config.auth;
  }

  async load(): Promise<void> {
    const response = await fetch(CONFIG_URL, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`Unable to load application config from ${CONFIG_URL}.`);
    }

    this.configValue = (await response.json()) as FbAppConfig;
  }
}
